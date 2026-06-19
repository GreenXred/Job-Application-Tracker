export type ApplicationStatus = "applied" | "interview" | "offer" | "rejected";

export type JobApplication = {

    id: number;
    createdAt: string;
    company: string;
    position: string;
    status: ApplicationStatus;
    salary: string;
    location: string;
    link: string;
    notes: string;
    
};