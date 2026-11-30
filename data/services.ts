// export type ServiceCategory =
//     | "Haircuts"
//     | "Hair & Beard"
//     | "Beard Grooming"
//     | "Hairline & Edge-ups"
//     | "Hair Treatments"
//     | "Grooming Packages";

// export type Service = {
//     id: string;
//     slug: string;
//     name: string;
//     category: ServiceCategory;
//     description: string;
//     price: number;
//     durationMinutes: number;
//     image?: string;
//     imageAlt?: string;
//     featured?: boolean;
// };

export type ServiceCategory = {
    id: string;
    name: string;
    slug: string;
};

export type Service = {
    id: string;
    slug: string;
    name: string;
    description: string | null;
    price: number;
    durationMinutes: number;
    image?: string | null;
    category: ServiceCategory;

    /**
     * Optional presentation metadata.
     * This is not part of the current Prisma Service model.
     */
    featured?: boolean;

    /**
     * Optional frontend-only image accessibility metadata.
     */
    imageAlt?: string;
};

export type ServiceCategoryFilter = {
    label: string;
    value: string;
};

export type ServiceCatalog = {
    services: Service[];
    categories: ServiceCategory[];
};

export type ServiceDataSource = "api" | "mock";

export type ServiceCatalogResult = ServiceCatalog & {
    source: ServiceDataSource;
    warning?: string;
};

// export const serviceCategories: Array<{
//     label: string;
//     value: ServiceCategory | "All";
// }> = [
//         { label: "All Services", value: "All" },
//         { label: "Haircuts", value: "Haircuts" },
//         { label: "Hair & Beard", value: "Hair & Beard" },
//         { label: "Beard Grooming", value: "Beard Grooming" },
//         { label: "Hairline & Edge-ups", value: "Hairline & Edge-ups" },
//         { label: "Hair Treatments", value: "Hair Treatments" },
//         { label: "Grooming Packages", value: "Grooming Packages" },
//     ];

// export const services: Service[] = [
//     // Haircuts
//     {
//         id: "service-01",
//         slug: "classic-haircut",
//         name: "Classic Haircut",
//         category: "Haircuts",
//         description:
//             "A tailored haircut shaped around your personal style, finished with clean detailing and a polished look.",
//         price: 35,
//         durationMinutes: 40,
//         image:
//             "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80",
//         imageAlt: "Barber creating a clean, precise haircut",
//         featured: true,
//     },
//     {
//         id: "service-02",
//         slug: "skin-fade",
//         name: "Skin Fade",
//         category: "Haircuts",
//         description:
//             "A precision fade blended seamlessly into your chosen style, with careful attention to shape and detail.",
//         price: 40,
//         durationMinutes: 45,
//         image:
//             "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80",
//         imageAlt: "Close-up of a barber working on a fade",
//     },
//     {
//         id: "service-03",
//         slug: "scissor-cut",
//         name: "Scissor Cut",
//         category: "Haircuts",
//         description:
//             "A considered scissor cut for a natural shape, balanced length, and a finish that suits your features.",
//         price: 38,
//         durationMinutes: 45,
//         image:
//             "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80",
//         imageAlt: "Modern barbershop with a professional grooming setup",
//     },

//     // Hair & Beard
//     {
//         id: "service-04",
//         slug: "haircut-and-beard",
//         name: "Haircut & Beard",
//         category: "Hair & Beard",
//         description:
//             "A complete grooming session combining a precision haircut with expert beard shaping and clean finishing.",
//         price: 55,
//         durationMinutes: 60,
//         image:
//             "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80",
//         imageAlt: "Barber carefully shaping a client's beard",
//         featured: true,
//     },
//     {
//         id: "service-05",
//         slug: "fade-and-beard",
//         name: "Fade & Beard",
//         category: "Hair & Beard",
//         description:
//             "A sharp fade paired with a carefully shaped beard for a balanced, clean, and confident appearance.",
//         price: 60,
//         durationMinutes: 70,
//         image:
//             "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80",
//         imageAlt: "Precision barbering and haircut detailing",
//     },

//     // Beard Grooming
//     {
//         id: "service-06",
//         slug: "beard-trim",
//         name: "Beard Trim",
//         category: "Beard Grooming",
//         description:
//             "Keep your beard in shape with a professional trim, balanced proportions, and a neat finish.",
//         price: 25,
//         durationMinutes: 25,
//         image:
//             "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80",
//         imageAlt: "Detailed beard trimming by a professional barber",
//     },
//     {
//         id: "service-07",
//         slug: "beard-shaping",
//         name: "Beard Shaping & Detail",
//         category: "Beard Grooming",
//         description:
//             "Defined contours, clean lines, and precise shaping to complement your face and personal style.",
//         price: 30,
//         durationMinutes: 30,
//     },

//     // Hairline & Edge-ups
//     {
//         id: "service-08",
//         slug: "hairline-cleanup",
//         name: "Hairline Cleanup",
//         category: "Hairline & Edge-ups",
//         description:
//             "Refresh your look with a clean, carefully detailed hairline and a sharp, natural-looking finish.",
//         price: 18,
//         durationMinutes: 15,
//     },
//     {
//         id: "service-09",
//         slug: "full-edge-up",
//         name: "Full Edge-up",
//         category: "Hairline & Edge-ups",
//         description:
//             "A complete detailing service for your hairline, temples, and neckline to restore a crisp appearance.",
//         price: 22,
//         durationMinutes: 20,
//     },

//     // Hair Treatments
//     {
//         id: "service-10",
//         slug: "scalp-treatment",
//         name: "Scalp Treatment",
//         category: "Hair Treatments",
//         description:
//             "A refreshing scalp-care treatment designed to complement your grooming routine and leave you feeling renewed.",
//         price: 30,
//         durationMinutes: 30,
//     },
//     {
//         id: "service-11",
//         slug: "hair-wash-and-style",
//         name: "Hair Wash & Style",
//         category: "Hair Treatments",
//         description:
//             "A refreshing wash followed by professional styling to leave your hair clean, manageable, and well finished.",
//         price: 25,
//         durationMinutes: 25,
//     },

//     // Grooming Packages
//     {
//         id: "service-12",
//         slug: "the-signature-experience",
//         name: "The Signature Experience",
//         category: "Grooming Packages",
//         description:
//             "A complete grooming experience combining a tailored haircut, beard detailing, and a refined finishing touch.",
//         price: 75,
//         durationMinutes: 90,
//         image:
//             "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80",
//         imageAlt: "Professional barber providing a premium grooming experience",
//         featured: true,
//     },
//     {
//         id: "service-13",
//         slug: "the-complete-refresh",
//         name: "The Complete Refresh",
//         category: "Grooming Packages",
//         description:
//             "A considered combination of haircut, beard care, and hair wash for a refreshed, well-groomed appearance.",
//         price: 85,
//         durationMinutes: 100,
//     },
// ];