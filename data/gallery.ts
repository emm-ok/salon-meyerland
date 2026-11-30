export type GalleryCategory =
    | "Haircuts"
    | "Beard Grooming"
    | "Salon"
    | "Barbering"
    | "Finished Styles";

export type GalleryImage = {
    id: string;
    src: string;
    alt: string;
    title: string;
    category: GalleryCategory;
    featured?: boolean;
};

export const galleryCategories: Array<{
    label: string;
    value: GalleryCategory | "All";
}> = [
        { label: "All Work", value: "All" },
        { label: "Haircuts", value: "Haircuts" },
        { label: "Beard Grooming", value: "Beard Grooming" },
        { label: "Salon", value: "Salon" },
        { label: "Barbering", value: "Barbering" },
        { label: "Finished Styles", value: "Finished Styles" },
    ];

export const galleryImages: GalleryImage[] = [
    {
        id: "gallery-01",
        src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1200&q=80",
        alt: "Barber working on a detailed fade haircut",
        title: "Precision in every detail",
        category: "Haircuts",
        featured: true,
    },
    {
        id: "gallery-02",
        src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80",
        alt: "Barber carefully shaping a beard",
        title: "The art of beard grooming",
        category: "Beard Grooming",
    },
    {
        id: "gallery-03",
        src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80",
        alt: "Interior of a modern barbershop",
        title: "A space to unwind",
        category: "Salon",
    },
    {
        id: "gallery-04",
        src: "https://images.unsplash.com/photo-1599351431202-1e0f0137899a?auto=format&fit=crop&w=1000&q=80",
        alt: "Barber carefully finishing a haircut",
        title: "The finishing touch",
        category: "Barbering",
    },
    {
        id: "gallery-05",
        src: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
        alt: "Portrait of a man with a clean, finished hairstyle",
        title: "Personal style",
        category: "Finished Styles",
    },
    {
        id: "gallery-06",
        src: "https://images.unsplash.com/photo-1621605815971-fbc98d665033?auto=format&fit=crop&w=1000&q=80",
        alt: "Close-up of a barber performing a haircut",
        title: "Precision barbering",
        category: "Barbering",
    },
    {
        id: "gallery-07",
        src: "https://images.unsplash.com/photo-1622286342621-4bd786c2447c?auto=format&fit=crop&w=1000&q=80",
        alt: "Detailed beard grooming process",
        title: "Clean lines, considered shape",
        category: "Beard Grooming",
    },
    {
        id: "gallery-08",
        src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=1000&q=80",
        alt: "Portrait showcasing a finished hairstyle",
        title: "A look of confidence",
        category: "Finished Styles",
    },
    {
        id: "gallery-09",
        src: "https://images.unsplash.com/photo-1503951914875-452162b0f3f1?auto=format&fit=crop&w=1000&q=80",
        alt: "Contemporary salon interior and barbering stations",
        title: "Salon Meyerland atmosphere",
        category: "Salon",
    },
];