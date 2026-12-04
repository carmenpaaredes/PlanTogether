//Forma de un plan
export type Plan ={
    id: string;
    title: string;
    startsAt: Date;
    location: string;
    ownerId: string;
    shareToken: string;
    participantIds: string[];
}

//Carmen inicia sesion
export const CURRENT_USER_ID = "carmen";

export const plans: Plan[] = [
    {
        id: "1",
        title: "Weekend in Prague",
        startsAt: new Date("2026-12-05"),
        location: "Prague, Czech Republic",
        ownerId: "carmen",
        shareToken: "prague",
        participantIds: ["carmen", "marina", "elias"],
    },
    {
        id: "2",
        title: "Trip to Paris",
        startsAt: new Date("2026-12-10"),
        location: "Paris, France",
        ownerId: "carmen",
        shareToken: "paris",
        participantIds: ["carmen", "marina", "elias"],
    },
    {
        id: "3",
        title: "Weekend in Berlin",
        startsAt: new Date("2026-12-15"),
        location: "Berlin, Germany",
        ownerId: "elias",
        shareToken: "berlin",
        participantIds: ["carmen", "marina", "elias"],
    },
    {
        id: "4",
        title: "Trip to London",
        startsAt: new Date("2026-12-20"),
        location: "London, United Kingdom",
        ownerId: "marina",
        shareToken: "london",
        participantIds: ["marina", "elias"]
    }
];