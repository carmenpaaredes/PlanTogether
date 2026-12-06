//Forma de un plan
export type Plan ={
    id: string;
    title: string;
    startsAt: Date;
    location: string;
    visibility: string
    ownerId: string;
    shareToken: string | null;
    participantIds: string[];
}

