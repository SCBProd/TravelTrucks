import type { CamperListItem } from "@/types/camper";


export const campers: CamperListItem[] = [
    {
        id: "1",
        name: "Luxury Camper Van",
        price: 120,
        rating: 4.8,
        totalReviews: 32,
        location: "Berlin",
        description: "Comfortable camper with kitchen, bathroom and sleeping area.",
        engine: "diesel",
        transmission: "automatic",
        coverImage: "/images/camper1.jpg",
        form: "alcove",
        length: "",
        width: "",
        height: "", 
        tank: "",
        consumption: "",
        amenities: [],
        createdAt: "",
        updatedAt: ""
    },

    {
        id: "2",
        name: "Family Alcove Camper",
        price: 150,
        rating: 4.9,
        totalReviews: 54,
        location: "Munich",
        description: "Large family camper with plenty of space.",
        engine: "diesel",
        transmission: "manual",
        form: "alcove",
        coverImage: "/images/camper2.jpg",
        length: "",
        width: "",
        height: "",
        tank: "",
        consumption: "",
        amenities: [],
        createdAt: "",
        updatedAt: ""
    },
];