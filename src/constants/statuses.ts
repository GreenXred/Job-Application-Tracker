import type { ApplicationStatus } from "../types/application";

export const APPLICATION_STATUSES: { value: ApplicationStatus; label: string }[] = [

    { value: "applied", label: "Applied" },
    { value: "interview", label: "Interview" },
    { value: "offer", label: "Offer" },
    { value: "rejected", label: "Rejected" }

];

export const STATUS_STYLES: Record<ApplicationStatus, string> = {

    applied: "bg-blue-100 text-blue-700",
    interview: "bg-amber-100 text-amber-700",
    offer: "bg-emerald-100 text-emerald-700",
    rejected: "bg-red-100 text-red-700"
    
};