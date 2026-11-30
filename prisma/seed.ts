
import "dotenv/config";

import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../generated/prisma/client";

const connectionString = process.env.DATABASE_URL;

if (!connectionString) {
    throw new Error("DATABASE_URL is required.");
}

const adapter = new PrismaPg({ connectionString });
const prisma = new PrismaClient({ adapter });

/**
 * -------------------------------------------------------
 * DATE AND TIME HELPERS
 * -------------------------------------------------------
 */

const TIMEZONE = "America/Chicago";

function getLocalDateString(date = new Date()): string {
    const parts = new Intl.DateTimeFormat("en-CA", {
        timeZone: TIMEZONE,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).formatToParts(date);

    const get = (type: string) =>
        parts.find((part) => part.type === type)?.value ?? "";

    return `${get("year")}-${get("month")}-${get("day")}`;
}

function addCalendarDays(dateString: string, days: number): string {
    const date = new Date(`${dateString}T12:00:00Z`);

    date.setUTCDate(date.getUTCDate() + days);

    return date.toISOString().slice(0, 10);
}

/**
 * Returns a future or past date for a specific weekday.
 *
 * weekday:
 * 1 = Monday
 * 2 = Tuesday
 * ...
 * 6 = Saturday
 * 7 = Sunday
 */
function getWeekdayDate(
    weekday: number,
    direction: "past" | "future",
    weeks = 1,
): string {
    const today = getLocalDateString();
    const todayDate = new Date(`${today}T12:00:00Z`);

    const currentWeekday = todayDate.getUTCDay() || 7;

    let days: number;

    if (direction === "future") {
        days = (weekday - currentWeekday + 7) % 7;

        if (days === 0) days = 7;

        days += (weeks - 1) * 7;
    } else {
        days = (currentWeekday - weekday + 7) % 7;

        if (days === 0) days = 7;

        days += (weeks - 1) * 7;
    }

    return addCalendarDays(
        today,
        direction === "future" ? days : -days,
    );
}

/**
 * Converts a Houston local date and wall-clock time into
 * the correct UTC instant, accounting for DST.
 */
function zonedDateTime(
    dateString: string,
    hour: number,
    minute: number,
): Date {
    const [year, month, day] = dateString.split("-").map(Number);

    const targetUtc = Date.UTC(
        year,
        month - 1,
        day,
        hour,
        minute,
    );

    let result = targetUtc;

    for (let i = 0; i < 3; i++) {
        const formatted = new Intl.DateTimeFormat("en-US", {
            timeZone: TIMEZONE,
            year: "numeric",
            month: "2-digit",
            day: "2-digit",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hourCycle: "h23",
        }).formatToParts(new Date(result));

        const values = Object.fromEntries(
            formatted.map((part) => [part.type, part.value]),
        );

        const representedUtc = Date.UTC(
            Number(values.year),
            Number(values.month) - 1,
            Number(values.day),
            Number(values.hour),
            Number(values.minute),
            Number(values.second),
        );

        result += targetUtc - representedUtc;
    }

    return new Date(result);
}

/**
 * PostgreSQL TIME columns are represented by Date objects
 * in Prisma. The date portion is ignored by PostgreSQL.
 */
function databaseTime(hour: number, minute = 0): Date {
    return new Date(
        Date.UTC(1970, 0, 1, hour, minute, 0),
    );
}

function addMinutes(date: Date, minutes: number): Date {
    return new Date(date.getTime() + minutes * 60_000);
}

function getEndTime(
    dateString: string,
    hour: number,
    minute: number,
    durationMinutes: number,
): Date {
    return addMinutes(
        zonedDateTime(dateString, hour, minute),
        durationMinutes,
    );
}

/**
 * -------------------------------------------------------
 * USERS
 * -------------------------------------------------------
 */

async function seedUsers() {
    const users = [
        {
            name: "The Upper Hand Salon Owner",
            email: "owner@theupperhandsalon.test",
            role: "OWNER" as const,
        },
        {
            name: "The Upper Hand Salon Administrator",
            email: "admin@theupperhandsalon.test",
            role: "ADMIN" as const,
        },
        {
            name: "Marcus James",
            email: "marcus@theupperhandsalon.test",
            role: "STAFF" as const,
        },
        {
            name: "Daniel Brooks",
            email: "daniel@theupperhandsalon.test",
            role: "STAFF" as const,
        },
        {
            name: "Alex Morgan",
            email: "alex@theupperhandsalon.test",
            role: "STAFF" as const,
        },
    ];

    const result = [];

    for (const user of users) {
        const record = await prisma.user.upsert({
            where: { email: user.email },
            update: {
                name: user.name,
                role: user.role,
            },
            create: user,
        });

        result.push(record);
    }

    console.log(`✓ ${result.length} users seeded.`);

    return result;
}

/**
 * -------------------------------------------------------
 * SERVICE CATEGORIES
 * -------------------------------------------------------
 */

async function seedServiceCategories() {
    const categories = [
        {
            name: "Haircuts",
            slug: "haircuts",
            description:
                "Professional haircuts tailored to your style, features and preferences.",
            sortOrder: 1,
        },
        {
            name: "Hair & Beard",
            slug: "hair-and-beard",
            description:
                "Complete grooming services combining precision haircuts and beard care.",
            sortOrder: 2,
        },
        {
            name: "Beard Grooming",
            slug: "beard-grooming",
            description:
                "Professional beard trimming, shaping and maintenance.",
            sortOrder: 3,
        },
        {
            name: "Hairline & Edge-ups",
            slug: "hairline-and-edge-ups",
            description:
                "Clean, precise hairline detailing and edge-up services.",
            sortOrder: 4,
        },
        {
            name: "Hair Treatments",
            slug: "hair-treatments",
            description:
                "Specialized treatments to maintain healthy hair and scalp.",
            sortOrder: 5,
        },
        {
            name: "Grooming Packages",
            slug: "grooming-packages",
            description:
                "Combined grooming experiences for a complete, polished look.",
            sortOrder: 6,
        },
    ];

    const result = [];

    for (const category of categories) {
        const record = await prisma.serviceCategory.upsert({
            where: { slug: category.slug },
            update: {
                name: category.name,
                description: category.description,
                sortOrder: category.sortOrder,
                isActive: true,
            },
            create: category,
        });

        result.push(record);
    }

    console.log(`✓ ${result.length} service categories seeded.`);

    return result;
}

/**
 * -------------------------------------------------------
 * SERVICES
 * -------------------------------------------------------
 */

async function seedServices() {
    const categories = await prisma.serviceCategory.findMany();

    const categoryMap = new Map(
        categories.map((category) => [
            category.slug,
            category.id,
        ]),
    );

    const services = [
        {
            name: "Classic Haircut",
            slug: "classic-haircut",
            description:
                "A personalized haircut finished with clean detailing and professional styling.",
            price: 35,
            durationMinutes: 45,
            categorySlug: "haircuts",
            image:
                "https://images.unsplash.com/photo-1503951914875-452162b0f3f1",
        },
        {
            name: "Skin Fade",
            slug: "skin-fade",
            description:
                "A precision skin fade with seamless blending, clean transitions and a refined finish.",
            price: 40,
            durationMinutes: 50,
            categorySlug: "haircuts",
            image:
                "https://images.unsplash.com/photo-1621605815971-fbc98d665033",
        },
        {
            name: "Scissor Cut",
            slug: "scissor-cut",
            description:
                "A detailed scissor haircut designed for natural shape, texture and movement.",
            price: 40,
            durationMinutes: 45,
            categorySlug: "haircuts",
            image:
                "https://images.unsplash.com/photo-1599351431202-1e0f0137899a",
        },
        {
            name: "Haircut & Beard",
            slug: "haircut-and-beard",
            description:
                "A complete grooming session with a tailored haircut and professionally shaped beard.",
            price: 60,
            durationMinutes: 75,
            categorySlug: "hair-and-beard",
            image:
                "https://images.unsplash.com/photo-1622286342621-4bd786c2447c",
        },
        {
            name: "Beard Trim & Shape",
            slug: "beard-trim-and-shape",
            description:
                "A clean beard trim with precise shaping and a balanced finish.",
            price: 25,
            durationMinutes: 30,
            categorySlug: "beard-grooming",
            image:
                "https://images.unsplash.com/photo-1621607512214-68297480165e",
        },
        {
            name: "Hairline & Edge-up",
            slug: "hairline-and-edge-up",
            description:
                "A sharp, clean hairline and carefully detailed edges.",
            price: 20,
            durationMinutes: 20,
            categorySlug: "hairline-and-edge-ups",
            image:
                "https://images.unsplash.com/photo-1503951914875-452162b0f3f1",
        },
        {
            name: "Hair Wash & Treatment",
            slug: "hair-wash-and-treatment",
            description:
                "A refreshing hair wash followed by a nourishing treatment.",
            price: 30,
            durationMinutes: 35,
            categorySlug: "hair-treatments",
            image:
                "https://images.unsplash.com/photo-1599351431202-1e0f0137899a",
        },
        {
            name: "The Complete Grooming Experience",
            slug: "complete-grooming-experience",
            description:
                "A complete grooming package featuring a haircut, beard shaping and finishing touches.",
            price: 75,
            durationMinutes: 90,
            categorySlug: "grooming-packages",
            image:
                "https://images.unsplash.com/photo-1622286342621-4bd786c2447c",
        },
    ];

    const result = [];

    for (const service of services) {
        const categoryId = categoryMap.get(service.categorySlug);

        if (!categoryId) {
            throw new Error(
                `Missing service category: ${service.categorySlug}`,
            );
        }

        const record = await prisma.service.upsert({
            where: { slug: service.slug },
            update: {
                name: service.name,
                description: service.description,
                image: service.image,
                price: service.price,
                durationMinutes: service.durationMinutes,
                categoryId,
                isActive: true,
            },
            create: {
                name: service.name,
                slug: service.slug,
                description: service.description,
                image: service.image,
                price: service.price,
                durationMinutes: service.durationMinutes,
                categoryId,
            },
        });

        result.push(record);
    }

    console.log(`✓ ${result.length} services seeded.`);

    return result;
}

/**
 * -------------------------------------------------------
 * BARBERS
 * -------------------------------------------------------
 */

async function seedBarbers() {
    const users = await prisma.user.findMany({
        where: {
            email: {
                in: [
                    "marcus@theupperhandsalon.test",
                    "daniel@theupperhandsalon.test",
                    "alex@theupperhandsalon.test",
                ],
            },
        },
    });

    const userMap = new Map(
        users.map((user) => [user.email, user.id]),
    );

    const barbers = [
        {
            name: "Marcus James",
            slug: "marcus-james",
            title: "Master Barber",
            biography:
                "With years of experience in precision cuts and modern grooming, Marcus focuses on delivering a personalized experience and consistently sharp results.",
            image:
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
            specialties: [
                "Skin fades",
                "Classic cuts",
                "Precision detailing",
            ],
            yearsOfExperience: 9,
            userEmail: "marcus@theupperhandsalon.test",
        },
        {
            name: "Daniel Brooks",
            slug: "daniel-brooks",
            title: "Senior Barber",
            biography:
                "Daniel combines traditional barbering techniques with contemporary styles to create clean, balanced looks.",
            image:
                "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d",
            specialties: [
                "Scissor cuts",
                "Beard shaping",
                "Textured styles",
            ],
            yearsOfExperience: 7,
            userEmail: "daniel@theupperhandsalon.test",
        },
        {
            name: "Alex Morgan",
            slug: "alex-morgan",
            title: "Professional Barber",
            biography:
                "Alex is passionate about detailed grooming, sharp finishes and helping clients find styles that suit them.",
            image:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d",
            specialties: [
                "Fades",
                "Hairline detailing",
                "Modern styles",
            ],
            yearsOfExperience: 5,
            userEmail: "alex@theupperhandsalon.test",
        },
    ];

    const result = [];

    for (const barber of barbers) {
        const userId = userMap.get(barber.userEmail);

        if (!userId) {
            throw new Error(
                `Missing staff user: ${barber.userEmail}`,
            );
        }

        const record = await prisma.barber.upsert({
            where: { slug: barber.slug },
            update: {
                name: barber.name,
                title: barber.title,
                biography: barber.biography,
                image: barber.image,
                specialties: barber.specialties,
                yearsOfExperience: barber.yearsOfExperience,
                userId,
                isActive: true,
            },
            create: {
                name: barber.name,
                slug: barber.slug,
                title: barber.title,
                biography: barber.biography,
                image: barber.image,
                specialties: barber.specialties,
                yearsOfExperience: barber.yearsOfExperience,
                userId,
            },
        });

        result.push(record);
    }

    console.log(`✓ ${result.length} barbers seeded.`);

    return result;
}

/**
 * -------------------------------------------------------
 * BARBER SCHEDULES
 * -------------------------------------------------------
 */

async function seedBarberSchedules() {
    const barbers = await prisma.barber.findMany({
        where: {
            slug: {
                in: [
                    "marcus-james",
                    "daniel-brooks",
                    "alex-morgan",
                ],
            },
        },
    });

    const weekdays = [
        "MONDAY",
        "TUESDAY",
        "WEDNESDAY",
        "THURSDAY",
        "FRIDAY",
        "SATURDAY",
    ] as const;

    const result = [];

    for (const barber of barbers) {
        for (const dayOfWeek of weekdays) {
            const record = await prisma.barberSchedule.upsert({
                where: {
                    barberId_dayOfWeek: {
                        barberId: barber.id,
                        dayOfWeek,
                    },
                },
                update: {
                    startTime: databaseTime(9),
                    endTime: databaseTime(18),
                    breakStart: databaseTime(13),
                    breakEnd: databaseTime(14),
                    isAvailable: true,
                },
                create: {
                    barberId: barber.id,
                    dayOfWeek,
                    startTime: databaseTime(9),
                    endTime: databaseTime(18),
                    breakStart: databaseTime(13),
                    breakEnd: databaseTime(14),
                    isAvailable: true,
                },
            });

            result.push(record);
        }

        // Explicitly mark Sunday as unavailable.
        await prisma.barberSchedule.upsert({
            where: {
                barberId_dayOfWeek: {
                    barberId: barber.id,
                    dayOfWeek: "SUNDAY",
                },
            },
            update: {
                startTime: databaseTime(9),
                endTime: databaseTime(18),
                breakStart: null,
                breakEnd: null,
                isAvailable: false,
            },
            create: {
                barberId: barber.id,
                dayOfWeek: "SUNDAY",
                startTime: databaseTime(9),
                endTime: databaseTime(18),
                breakStart: null,
                breakEnd: null,
                isAvailable: false,
            },
        });
    }

    console.log(
        `✓ ${result.length + barbers.length} barber schedules seeded.`,
    );

    return result;
}

/**
 * -------------------------------------------------------
 * BARBER TIME OFF
 * -------------------------------------------------------
 */

async function seedBarberTimeOff() {
    const barber = await prisma.barber.findUnique({
        where: { slug: "marcus-james" },
    });

    if (!barber) {
        throw new Error("Marcus James barber profile was not found.");
    }

    // Use a future Wednesday, separate from the sample appointments.
    const date = getWeekdayDate(3, "future", 3);

    const startAt = zonedDateTime(date, 9, 0);
    const endAt = zonedDateTime(date, 18, 0);

    const reason = "Seed test: personal leave";

    const existing = await prisma.barberTimeOff.findFirst({
        where: {
            barberId: barber.id,
            reason,
        },
    });

    const record = existing
        ? await prisma.barberTimeOff.update({
            where: { id: existing.id },
            data: {
                startAt,
                endAt,
                reason,
            },
        })
        : await prisma.barberTimeOff.create({
            data: {
                barberId: barber.id,
                startAt,
                endAt,
                reason,
            },
        });

    console.log("✓ Barber time off seeded.");

    return record;
}

/**
 * -------------------------------------------------------
 * CUSTOMERS
 * -------------------------------------------------------
 */

async function seedCustomers() {
    const customers = [
        {
            firstName: "James",
            lastName: "Wilson",
            email: "james.wilson@example.test",
            phone: "+17135550101",
        },
        {
            firstName: "Michael",
            lastName: "Thompson",
            email: "michael.thompson@example.test",
            phone: "+17135550102",
        },
        {
            firstName: "David",
            lastName: "Anderson",
            email: "david.anderson@example.test",
            phone: "+17135550103",
        },
        {
            firstName: "Christopher",
            lastName: "Taylor",
            email: "christopher.taylor@example.test",
            phone: "+17135550104",
        },
        {
            firstName: "Anthony",
            lastName: "Robinson",
            email: "anthony.robinson@example.test",
            phone: "+17135550105",
        },
        {
            firstName: "Matthew",
            lastName: "Harris",
            email: "matthew.harris@example.test",
            phone: "+17135550106",
        },
        {
            firstName: "Joshua",
            lastName: "Martin",
            email: "joshua.martin@example.test",
            phone: "+17135550107",
        },
    ];

    const result = [];

    for (const customer of customers) {
        const record = await prisma.customer.upsert({
            where: { phone: customer.phone },
            update: {
                firstName: customer.firstName,
                lastName: customer.lastName,
                email: customer.email,
            },
            create: customer,
        });

        result.push(record);
    }

    console.log(`✓ ${result.length} customers seeded.`);

    return result;
}

/**
 * -------------------------------------------------------
 * APPOINTMENTS
 * -------------------------------------------------------
 */

async function seedAppointments() {
    const [
        customers,
        barbers,
        services,
    ] = await Promise.all([
        prisma.customer.findMany(),
        prisma.barber.findMany({
            where: {
                slug: {
                    in: [
                        "marcus-james",
                        "daniel-brooks",
                        "alex-morgan",
                    ],
                },
            },
        }),
        prisma.service.findMany(),
    ]);

    const customerMap = new Map(
        customers.map((customer) => [
            customer.phone,
            customer.id,
        ]),
    );

    const barberMap = new Map(
        barbers.map((barber) => [
            barber.slug,
            barber.id,
        ]),
    );

    const serviceMap = new Map(
        services.map((service) => [
            service.slug,
            service,
        ]),
    );

    const definitions = [
        {
            reference: "THE-UPPER-HAND-SEED-COMPLETED-001",
            customerPhone: "+17135550101",
            barberSlug: "marcus-james",
            serviceSlug: "classic-haircut",
            weekday: 2,
            direction: "past" as const,
            weeks: 2,
            hour: 10,
            minute: 0,
            status: "COMPLETED" as const,
            customerNotes: "Prefers a low taper fade.",
            internalNotes: "Sample completed appointment.",
        },
        {
            reference: "THE-UPPER-HAND-SEED-COMPLETED-002",
            customerPhone: "+17135550102",
            barberSlug: "daniel-brooks",
            serviceSlug: "haircut-and-beard",
            weekday: 4,
            direction: "past" as const,
            weeks: 1,
            hour: 11,
            minute: 0,
            status: "COMPLETED" as const,
            customerNotes: "Keep beard length natural.",
            internalNotes: "Sample completed appointment.",
        },
        {
            reference: "THE-UPPER-HAND-SEED-COMPLETED-003",
            customerPhone: "+17135550103",
            barberSlug: "alex-morgan",
            serviceSlug: "skin-fade",
            weekday: 6,
            direction: "past" as const,
            weeks: 1,
            hour: 10,
            minute: 0,
            status: "COMPLETED" as const,
            customerNotes: null,
            internalNotes: "Sample completed appointment.",
        },
        {
            reference: "THE-UPPER-HAND-SEED-CANCELLED-001",
            customerPhone: "+17135550104",
            barberSlug: "marcus-james",
            serviceSlug: "beard-trim-and-shape",
            weekday: 3,
            direction: "past" as const,
            weeks: 1,
            hour: 15,
            minute: 0,
            status: "CANCELLED" as const,
            customerNotes: null,
            internalNotes: null,
            cancellationReason: "Customer requested cancellation.",
        },
        {
            reference: "THE-UPPER-HAND-SEED-NOSHOW-001",
            customerPhone: "+17135550105",
            barberSlug: "daniel-brooks",
            serviceSlug: "classic-haircut",
            weekday: 5,
            direction: "past" as const,
            weeks: 2,
            hour: 15,
            minute: 0,
            status: "NO_SHOW" as const,
            customerNotes: null,
            internalNotes: "Customer did not arrive.",
        },
        {
            reference: "THE-UPPER-HAND-SEED-PENDING-001",
            customerPhone: "+17135550106",
            barberSlug: "marcus-james",
            serviceSlug: "classic-haircut",
            weekday: 1,
            direction: "future" as const,
            weeks: 1,
            hour: 10,
            minute: 0,
            status: "PENDING" as const,
            customerNotes: "First visit.",
            internalNotes: null,
        },
        {
            reference: "THE-UPPER-HAND-SEED-CONFIRMED-001",
            customerPhone: "+17135550107",
            barberSlug: "alex-morgan",
            serviceSlug: "haircut-and-beard",
            weekday: 2,
            direction: "future" as const,
            weeks: 1,
            hour: 11,
            minute: 0,
            status: "CONFIRMED" as const,
            customerNotes: "Please keep the sides short.",
            internalNotes: "Sample confirmed appointment.",
        },
    ];

    const result = [];

    for (const definition of definitions) {
        const customerId = customerMap.get(
            definition.customerPhone,
        );

        const barberId = barberMap.get(
            definition.barberSlug,
        );

        const service = serviceMap.get(
            definition.serviceSlug,
        );

        if (!customerId || !barberId || !service) {
            throw new Error(
                `Missing related record for ${definition.reference}.`,
            );
        }

        const date = getWeekdayDate(
            definition.weekday,
            definition.direction,
            definition.weeks,
        );

        const startAt = zonedDateTime(
            date,
            definition.hour,
            definition.minute,
        );

        const endAt = getEndTime(
            date,
            definition.hour,
            definition.minute,
            service.durationMinutes,
        );

        const record = await prisma.appointment.upsert({
            where: {
                bookingReference: definition.reference,
            },
            update: {
                customerId,
                barberId,
                serviceId: service.id,
                startAt,
                endAt,
                status: definition.status,
                serviceName: service.name,
                durationMinutes: service.durationMinutes,
                price: service.price,
                currency: "USD",
                customerNotes: definition.customerNotes,
                internalNotes: definition.internalNotes,
                cancellationReason:
                    "cancellationReason" in definition
                        ? definition.cancellationReason
                        : null,
            },
            create: {
                bookingReference: definition.reference,
                customerId,
                barberId,
                serviceId: service.id,
                startAt,
                endAt,
                status: definition.status,
                serviceName: service.name,
                durationMinutes: service.durationMinutes,
                price: service.price,
                currency: "USD",
                customerNotes: definition.customerNotes,
                internalNotes: definition.internalNotes,
                cancellationReason:
                    "cancellationReason" in definition
                        ? definition.cancellationReason
                        : null,
            },
        });

        result.push(record);
    }

    console.log(`✓ ${result.length} appointments seeded.`);

    return result;
}

/**
 * -------------------------------------------------------
 * PAYMENTS
 * -------------------------------------------------------
 */

async function seedPayments() {
    const paymentDefinitions = [
        {
            reference: "THE-UPPER-HAND-SEED-COMPLETED-001",
            amount: 35,
            status: "PAID" as const,
            method: "CARD" as const,
            provider: "STRIPE" as const,
            providerReference: "SEED-PAYMENT-001",
            paid: true,
        },
        {
            reference: "THE-UPPER-HAND-SEED-COMPLETED-002",
            amount: 60,
            status: "PAID" as const,
            method: "CASH" as const,
            provider: "MANUAL" as const,
            providerReference: null,
            paid: true,
        },
        {
            reference: "THE-UPPER-HAND-SEED-COMPLETED-003",
            amount: 40,
            status: "PAID" as const,
            method: "ONLINE" as const,
            provider: "PAYSTACK" as const,
            providerReference: "SEED-PAYMENT-003",
            paid: true,
        },
        {
            reference: "THE-UPPER-HAND-SEED-CANCELLED-001",
            amount: 25,
            status: "REFUNDED" as const,
            method: "CARD" as const,
            provider: "STRIPE" as const,
            providerReference: "SEED-PAYMENT-004",
            paid: false,
            refunded: true,
        },
        {
            reference: "THE-UPPER-HAND-SEED-NOSHOW-001",
            amount: 35,
            status: "FAILED" as const,
            method: "CARD" as const,
            provider: "STRIPE" as const,
            providerReference: "SEED-PAYMENT-005",
            paid: false,
        },
        {
            reference: "THE-UPPER-HAND-SEED-PENDING-001",
            amount: 35,
            status: "PENDING" as const,
            method: null,
            provider: null,
            providerReference: null,
            paid: false,
        },
        {
            reference: "THE-UPPER-HAND-SEED-CONFIRMED-001",
            amount: 30,
            status: "PROCESSING" as const,
            method: "ONLINE" as const,
            provider: "PAYSTACK" as const,
            providerReference: "SEED-PAYMENT-007",
            paid: false,
        },
    ];

    const result = [];

    for (const definition of paymentDefinitions) {
        const appointment = await prisma.appointment.findUnique({
            where: {
                bookingReference: definition.reference,
            },
        });

        if (!appointment) {
            throw new Error(
                `Missing appointment ${definition.reference}.`,
            );
        }

        const paidAt = definition.paid
            ? addMinutes(appointment.startAt, -30)
            : null;

        const refundedAt = definition.refunded
            ? addMinutes(appointment.startAt, 60)
            : null;

        const data = {
            appointmentId: appointment.id,
            amount: definition.amount,
            currency: "USD",
            status: definition.status,
            method: definition.method,
            provider: definition.provider,
            providerReference: definition.providerReference,
            paidAt,
            refundedAt,
        };

        const record = definition.providerReference
            ? await prisma.payment.upsert({
                where: {
                    providerReference: definition.providerReference,
                },
                update: data,
                create: data,
            })
            : await upsertManualPayment(
                appointment.id,
                data,
            );

        result.push(record);
    }

    console.log(`✓ ${result.length} payments seeded.`);

    return result;
}

/**
 * Payment has no unique key for manual payments.
 * Use the appointment relation to find the seed record.
 */
async function upsertManualPayment(
    appointmentId: string,
    data: {
        appointmentId: string;
        amount: number;
        currency: string;
        status:
        | "PENDING"
        | "PROCESSING"
        | "PAID"
        | "PARTIALLY_PAID"
        | "FAILED"
        | "REFUNDED";
        method: "CASH" | "CARD" | "BANK_TRANSFER" | "ONLINE" | "OTHER" | null;
        provider: "STRIPE" | "PAYSTACK" | "MANUAL" | "OTHER" | null;
        providerReference: string | null;
        paidAt: Date | null;
        refundedAt: Date | null;
    },
) {
    const existing = await prisma.payment.findFirst({
        where: {
            appointmentId,
            providerReference: null,
        },
    });

    if (existing) {
        return prisma.payment.update({
            where: { id: existing.id },
            data,
        });
    }

    return prisma.payment.create({ data });
}

/**
 * -------------------------------------------------------
 * REVIEWS
 * -------------------------------------------------------
 */

async function seedReviews() {
    const definitions = [
        {
            appointmentReference: "THE-UPPER-HAND-SEED-COMPLETED-001",
            rating: 5,
            comment:
                "Excellent service. The haircut was exactly what I wanted, and the attention to detail was impressive.",
            isPublished: true,
        },
        {
            appointmentReference: "THE-UPPER-HAND-SEED-COMPLETED-002",
            rating: 5,
            comment:
                "Great experience from start to finish. Clean cut and excellent beard shaping.",
            isPublished: true,
        },
        {
            appointmentReference: "THE-UPPER-HAND-SEED-COMPLETED-003",
            rating: 4,
            comment:
                "Professional service and a great fade. I will definitely be back.",
            isPublished: false,
        },
    ];

    const result = [];

    for (const definition of definitions) {
        const appointment = await prisma.appointment.findUnique({
            where: {
                bookingReference: definition.appointmentReference,
            },
        });

        if (!appointment) {
            throw new Error(
                `Missing appointment ${definition.appointmentReference}.`,
            );
        }

        const record = await prisma.review.upsert({
            where: {
                appointmentId: appointment.id,
            },
            update: {
                customerId: appointment.customerId,
                rating: definition.rating,
                comment: definition.comment,
                isPublished: definition.isPublished,
            },
            create: {
                appointmentId: appointment.id,
                customerId: appointment.customerId,
                rating: definition.rating,
                comment: definition.comment,
                isPublished: definition.isPublished,
            },
        });

        result.push(record);
    }

    console.log(`✓ ${result.length} reviews seeded.`);

    return result;
}

/**
 * -------------------------------------------------------
 * MAIN SEED FUNCTION
 * -------------------------------------------------------
 */

async function main() {
    console.log("\nStarting The Upper Hand Salon database seed...\n");

    await seedUsers();
    await seedServiceCategories();
    await seedServices();
    await seedBarbers();
    await seedBarberSchedules();
    await seedBarberTimeOff();
    await seedCustomers();
    await seedAppointments();
    await seedPayments();
    await seedReviews();

    // BusinessSettings is intentionally not seeded here.
    // It is already initialized by your existing settings seed.

    console.log("\n----------------------------------------");
    console.log("The Upper Hand Salon seed completed successfully.");
    console.log("----------------------------------------\n");
}

main()
    .catch((error) => {
        console.error("\nThe Upper Hand Salon seed failed:");
        console.error(error);
        process.exitCode = 1;
    })
    .finally(async () => {
        await prisma.$disconnect();
    });


// import { PrismaPg } from "@prisma/adapter-pg";
// import { PrismaClient } from "../generated/prisma/client";

// const connectionString = process.env.DATABASE_URL;

// if (!connectionString) {
//     throw new Error("DATABASE_URL is required.");
// }

// const adapter = new PrismaPg({
//     connectionString,
// });

// const prisma = new PrismaClient({
//     adapter,
// });

// async function main() {
//     await prisma.businessSettings.upsert({
//         where: {
//             id: "default",
//         },

//         update: {},

//         create: {
//             id: "default",

//             businessName: "The Upper Hand Salon",
//             tagline: "The Art of Looking Sharp.",

//             city: "Houston",
//             state: "Texas",
//             country: "USA",

//             timezone: "America/Chicago",
//             currency: "USD",

//             bookingEnabled: true,

//             slotIntervalMinutes: 15,
//             minimumNoticeHours: 2,
//             advanceBookingDays: 60,
//             cancellationWindowHours: 24,

//             depositEnabled: false,

//             openingHours: {
//                 monday: {
//                     isOpen: true,
//                     open: "09:00",
//                     close: "19:00",
//                 },
//                 tuesday: {
//                     isOpen: true,
//                     open: "09:00",
//                     close: "19:00",
//                 },
//                 wednesday: {
//                     isOpen: true,
//                     open: "09:00",
//                     close: "19:00",
//                 },
//                 thursday: {
//                     isOpen: true,
//                     open: "09:00",
//                     close: "19:00",
//                 },
//                 friday: {
//                     isOpen: true,
//                     open: "09:00",
//                     close: "19:00",
//                 },
//                 saturday: {
//                     isOpen: true,
//                     open: "09:00",
//                     close: "18:00",
//                 },
//                 sunday: {
//                     isOpen: false,
//                     open: null,
//                     close: null,
//                 },
//             },
//         },
//     });

//     console.log("The Upper Hand Salon business settings initialized.");
// }

// main()
//     .catch((error) => {
//         console.error(error);
//         process.exit(1);
//     })
//     .finally(async () => {
//         await prisma.$disconnect();
//     });