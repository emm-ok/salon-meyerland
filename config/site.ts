
export const siteConfig = {
    name: "The Upper Hand Salon",
    tagline: "The Art of Looking Sharp.",
    description:
        "A modern barbershop experience built around considered grooming, personal service, and attention to detail.",
    location: "Houston, Texas, USA",

    contact: {
        // Replace these with the salon's verified details.
        address: "Full business address to be added, Houston, TX, USA",
        phone: "+1 (000) 000-0000",
        phoneHref: "+10000000000",
        email: "hello@example.com",
        openingHours: [
            { day: "Monday", hours: "9:00 AM – 7:00 PM" },
            { day: "Tuesday", hours: "9:00 AM – 7:00 PM" },
            { day: "Wednesday", hours: "9:00 AM – 7:00 PM" },
            { day: "Thursday", hours: "9:00 AM – 7:00 PM" },
            { day: "Friday", hours: "9:00 AM – 7:00 PM" },
            { day: "Saturday", hours: "9:00 AM – 6:00 PM" },
            { day: "Sunday", hours: "Closed" },
        ],
        socials: [
            { label: "Instagram", href: "https://instagram.com/" },
            { label: "Facebook", href: "https://facebook.com/" },
        ],
        // Replace with the actual address or a verified Google Maps place URL.
        mapsQuery: "The Upper Hand Salon, Houston, Texas, USA",
    },

    navigation: [
        { label: "Home", href: "/" },
        { label: "Services", href: "/services" },
        { label: "Our Barbers", href: "/barbers" },
        { label: "Gallery", href: "/gallery" },
        { label: "About", href: "/about" },
        { label: "Contact", href: "/contact" },
    ],
};
