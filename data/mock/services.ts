import type {
    Service,
    ServiceCatalog,
    ServiceCategory,
} from "@/data/services";

export const mockServiceCategories: ServiceCategory[] = [
    {
        id: "category-01",
        name: "Haircuts",
        slug: "haircuts",
    },
    {
        id: "category-02",
        name: "Hair & Beard",
        slug: "hair-and-beard",
    },
    {
        id: "category-03",
        name: "Beard Grooming",
        slug: "beard-grooming",
    },
    {
        id: "category-04",
        name: "Hairline & Edge-ups",
        slug: "hairline-and-edge-ups",
    },
    {
        id: "category-05",
        name: "Hair Treatments",
        slug: "hair-treatments",
    },
    {
        id: "category-06",
        name: "Grooming Packages",
        slug: "grooming-packages",
    },
];

export const mockServices: Service[] = [
    // Haircuts
    {
        id: "service-01",
        slug: "classic-haircut",
        name: "Classic Haircut",
        category: mockServiceCategories[0],
        description:
            "A tailored haircut shaped around your personal style, finished with clean detailing and a polished look.",
        price: 35,
        durationMinutes: 40,
        image:
            "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Barber creating a clean, precise haircut",
        featured: true,
    },
    {
        id: "service-02",
        slug: "skin-fade",
        name: "Skin Fade",
        category: mockServiceCategories[0],
        description:
            "A precision fade blended seamlessly into your chosen style, with careful attention to shape and detail.",
        price: 40,
        durationMinutes: 45,
        image:
            "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Close-up of a barber working on a fade",
    },
    {
        id: "service-03",
        slug: "scissor-cut",
        name: "Scissor Cut",
        category: mockServiceCategories[0],
        description:
            "A considered scissor cut for a natural shape, balanced length, and a finish that suits your features.",
        price: 38,
        durationMinutes: 45,
        image:
            "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Modern barbershop with a professional grooming setup",
    },

    // Hair & Beard
    {
        id: "service-04",
        slug: "haircut-and-beard",
        name: "Haircut & Beard",
        category: mockServiceCategories[1],
        description:
            "A complete grooming session combining a precision haircut with expert beard shaping and clean finishing.",
        price: 55,
        durationMinutes: 60,
        image:
            "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Barber carefully shaping a client's beard",
        featured: true,
    },
    {
        id: "service-05",
        slug: "fade-and-beard",
        name: "Fade & Beard",
        category: mockServiceCategories[1],
        description:
            "A sharp fade paired with a carefully shaped beard for a balanced, clean, and confident appearance.",
        price: 60,
        durationMinutes: 70,
        image:
            "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Precision barbering and haircut detailing",
    },

    // Beard Grooming
    {
        id: "service-06",
        slug: "beard-trim",
        name: "Beard Trim",
        category: mockServiceCategories[2],
        description:
            "Keep your beard in shape with a professional trim, balanced proportions, and a neat finish.",
        price: 25,
        durationMinutes: 25,
        image:
            "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Detailed beard trimming by a professional barber",
    },
    {
        id: "service-07",
        slug: "beard-shaping",
        name: "Beard Shaping & Detail",
        category: mockServiceCategories[2],
        description:
            "Defined contours, clean lines, and precise shaping to complement your face and personal style.",
        price: 30,
        durationMinutes: 30,
    },

    // Hairline & Edge-ups
    {
        id: "service-08",
        slug: "hairline-cleanup",
        name: "Hairline Cleanup",
        category: mockServiceCategories[3],
        description:
            "Refresh your look with a clean, carefully detailed hairline and a sharp, natural-looking finish.",
        price: 18,
        durationMinutes: 15,
    },
    {
        id: "service-09",
        slug: "full-edge-up",
        name: "Full Edge-up",
        category: mockServiceCategories[3],
        description:
            "A complete detailing service for your hairline, temples, and neckline to restore a crisp appearance.",
        price: 22,
        durationMinutes: 20,
    },

    // Hair Treatments
    {
        id: "service-10",
        slug: "scalp-treatment",
        name: "Scalp Treatment",
        category: mockServiceCategories[4],
        description:
            "A refreshing scalp-care treatment designed to complement your grooming routine and leave you feeling renewed.",
        price: 30,
        durationMinutes: 30,
    },
    {
        id: "service-11",
        slug: "hair-wash-and-style",
        name: "Hair Wash & Style",
        category: mockServiceCategories[4],
        description:
            "A refreshing wash followed by professional styling to leave your hair clean, manageable, and well finished.",
        price: 25,
        durationMinutes: 25,
    },

    // Grooming Packages
    {
        id: "service-12",
        slug: "the-signature-experience",
        name: "The Signature Experience",
        category: mockServiceCategories[5],
        description:
            "A complete grooming experience combining a tailored haircut, beard detailing, and a refined finishing touch.",
        price: 75,
        durationMinutes: 90,
        image:
            "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Professional barber providing a premium grooming experience",
        featured: true,
    },
    {
        id: "service-13",
        slug: "the-complete-refresh",
        name: "The Complete Refresh",
        category: mockServiceCategories[5],
        description:
            "A considered combination of haircut, beard care, and hair wash for a refreshed, well-groomed appearance.",
        price: 85,
        durationMinutes: 100,
    },
];

export const mockServiceCatalog: ServiceCatalog = {
    services: mockServices,
    categories: mockServiceCategories,
};