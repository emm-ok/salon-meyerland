export type Barber = {
    id: string;
    slug: string;
    name: string;
    title: string;
    biography: string;
    specialties: string[];
    yearsOfExperience?: number;
    image: string;
    imageAlt: string;
};

export const barbers: Barber[] = [
    {
        id: "barber-01",
        slug: "marcus-james",
        name: "Marcus James",
        title: "Master Barber",
        biography:
            "With a thoughtful approach to modern barbering, Marcus combines technical precision with an understanding of individual style. His focus is on creating cuts that look considered, feel natural, and suit each client.",
        specialties: [
            "Precision fades",
            "Classic haircuts",
            "Modern styling",
        ],
        yearsOfExperience: 9,
        image:
            "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Portrait of a professional barber",
    },
    {
        id: "barber-02",
        slug: "daniel-brooks",
        name: "Daniel Brooks",
        title: "Senior Barber",
        biography:
            "Daniel brings a detail-focused approach to every appointment. From sharp fades to carefully shaped beards, he takes the time to understand what each client wants and delivers a clean, balanced finish.",
        specialties: [
            "Skin fades",
            "Beard shaping",
            "Hairline detailing",
        ],
        yearsOfExperience: 7,
        image:
            "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Portrait of a professional barber",
    },
    {
        id: "barber-03",
        slug: "alex-morgan",
        name: "Alex Morgan",
        title: "Professional Barber",
        biography:
            "Alex appreciates the craft behind a great haircut. His work brings together classic barbering techniques and contemporary styles, with an emphasis on personal attention and consistency.",
        specialties: [
            "Scissor cuts",
            "Classic styles",
            "Hair and beard combinations",
        ],
        yearsOfExperience: 5,
        image:
            "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=1000&q=80",
        imageAlt: "Portrait of a professional barber",
    },
];