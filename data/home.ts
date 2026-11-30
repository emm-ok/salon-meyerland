
export const homeContent = {
    hero: {
        eyebrow: "A BETTER KIND OF BARBERSHOP",
        title: "The art of looking sharp.",
        description:
            "More than a haircut. It's a moment for yourself. Experience exceptional grooming, thoughtful service, and a standard that speaks for itself.",
        primaryCta: "Book Your Experience",
        secondaryCta: "Explore Our Services",
        image:
            "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=2000&q=85",
        imageAlt: "Premium modern barbershop interior",
    },

    introduction: {
        eyebrow: "WELCOME TO THE UPPER HAND SALON",
        title: "Where good grooming becomes an experience.",
        description:
            "At The Upper Hand Salon, we believe a great haircut is about more than appearance. It's about confidence, personal style, and taking the time to get every detail right.",
        secondaryDescription:
            "From the moment you walk through our doors, expect a welcoming atmosphere, skilled hands, and an experience built around you.",
    },

    services: [
        {
            id: "classic-haircut",
            number: "01",
            name: "Classic Haircut",
            category: "HAIRCUTS",
            description:
                "A tailored haircut with clean detailing and a polished finish, designed around your personal style.",
            duration: "30–45 min",
            price: "$35",
            image:
                "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80",
            imageAlt: "Professional barber performing a classic haircut",
        },
        {
            id: "haircut-beard",
            number: "02",
            name: "Haircut & Beard",
            category: "SIGNATURE GROOMING",
            description:
                "A complete grooming experience combining a precision haircut with a carefully shaped beard.",
            duration: "45–60 min",
            price: "$55",
            image:
                "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=900&q=80",
            imageAlt: "Barber carefully grooming a client's beard",
        },
        {
            id: "beard-grooming",
            number: "03",
            name: "Beard Grooming",
            category: "BEARD CARE",
            description:
                "Keep your beard looking its best with expert shaping, clean lines, and detailed finishing.",
            duration: "20–30 min",
            price: "$25",
            image:
                "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=900&q=80",
            imageAlt: "Close-up of professional barber grooming",
        },
    ],

    about: {
        eyebrow: "THE UPPER HAND EXPERIENCE",
        title: "Precision in every detail. Confidence in every cut.",
        description:
            "We bring together craftsmanship, personal attention, and a genuine appreciation for the art of barbering. Every appointment is an opportunity to look your best and leave feeling even better.",
        highlights: [
            "Attention to every detail",
            "Personalized grooming experience",
            "A welcoming and relaxed atmosphere",
        ],
        image:
            "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1200&q=85",
        imageAlt: "Barber working with precision in a modern salon",
    },

    barbers: [
        {
            id: "barber-one",
            name: "Meet Our Team",
            role: "Professional Barber",
            specialty: "Precision cuts & modern styles",
            experience: "Experienced craft",
            image:
                "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=900&q=80",
            imageAlt: "Professional barber portrait",
        },
        {
            id: "barber-two",
            name: "Meet Our Team",
            role: "Professional Barber",
            specialty: "Fades & detailed grooming",
            experience: "Experienced craft",
            image:
                "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=900&q=80",
            imageAlt: "Professional barber portrait",
        },
        {
            id: "barber-three",
            name: "Meet Our Team",
            role: "Professional Barber",
            specialty: "Classic cuts & beard care",
            experience: "Experienced craft",
            image:
                "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=900&q=80",
            imageAlt: "Professional barber portrait",
        },
    ],
};



export const galleryContent = {
    eyebrow: "THE UPPER HAND STANDARD",
    title: "A closer look at the craft.",
    description:
        "From clean fades to carefully finished styles, take a look at the work, atmosphere, and attention to detail that define The Upper Hand experience.",
    images: [
        {
            id: "gallery-01",
            src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80",
            alt: "Barber creating a precise fade haircut",
            label: "Precision fades",
            className: "md:col-span-2 md:row-span-2",
        },
        {
            id: "gallery-02",
            src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=800&q=80",
            alt: "Detailed beard grooming in progress",
            label: "Beard detailing",
            className: "",
        },
        {
            id: "gallery-03",
            src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=800&q=80",
            alt: "Interior of a contemporary barbershop",
            label: "The Upper Hand atmosphere",
            className: "",
        },
        {
            id: "gallery-04",
            src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=800&q=80",
            alt: "Barber carefully finishing a client's haircut",
            label: "The finishing touch",
            className: "",
        },
    ],
};

export const testimonialsContent = {
    eyebrow: "A WORD FROM OUR CLIENTS",
    title: "Good experiences speak for themselves.",
    description:
        "A great grooming experience is one worth coming back for. Here's what clients can say about their time at The Upper Hand.",
    testimonials: [
        {
            id: "review-01",
            quote:
                "The attention to detail made all the difference. The experience was relaxed, professional, and the result was exactly what I wanted.",
            name: "Client review",
            service: "Haircut experience",
        },
        {
            id: "review-02",
            quote:
                "A welcoming atmosphere and a barber who actually takes the time to understand the style you're going for. Highly recommended.",
            name: "Client review",
            service: "Grooming experience",
        },
        {
            id: "review-03",
            quote:
                "From the service to the final result, everything felt considered. It's the kind of place you look forward to visiting again.",
            name: "Client review",
            service: "Overall experience",
        },
    ],
};

export const visitContent = {
    eyebrow: "PLAN YOUR VISIT",
    title: "Make time for a better grooming experience.",
    description:
        "Visit The Upper Hand Salon in Houston, Texas. Get in touch with our team or book your next appointment at a time that works for you.",
    location: {
        name: "The Upper Hand Salon",
        address: "Houston, Texas, USA",
        directionsUrl:
            "https://www.google.com/maps/search/?api=1&query=The Upper Hand+Salon+Houston+Texas",
    },
    // Replace these illustrative hours with the salon's confirmed schedule.
    hours: [
        { day: "Monday – Friday", time: "9:00 AM – 7:00 PM" },
        { day: "Saturday", time: "9:00 AM – 5:00 PM" },
        { day: "Sunday", time: "Closed" },
    ],
    contact: {
        phone: "",
        email: "",
    },
};

export const finalCtaContent = {
    eyebrow: "YOUR NEXT GREAT LOOK STARTS HERE",
    title: "Look sharp. Feel confident. Make it The Upper Hand.",
    description:
        "Good grooming starts with making time for yourself. Choose your service, find a time that suits you, and leave the rest to us.",
    buttonLabel: "Book Your Appointment",
};