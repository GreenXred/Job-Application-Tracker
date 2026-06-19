import type { JobApplication } from "../types/application";

export const initialApplications: JobApplication[] = [
    
    {
        id: 1,
        createdAt: "2026-06-18T10:00:00.000Z",
        company: "Yandex",
        position: "Frontend Developer",
        status: "applied",
        salary: "2000-3000$",
        location: "Remote",
        link: "https://example.com",
        notes: "Sent CV"
    },
    {
        id: 2,
        createdAt: "2026-06-19T10:00:00.000Z",
        company: "Avito",
        position: "Junior React Developer",
        status: "interview",
        salary: "1500-2500$",
        location: "Moscow",
        link: "https://example.com",
        notes: "HR interview scheduled"
    },
    {
        id: 3,
        createdAt: "2026-06-20T10:00:00.000Z",
        company: "Tinkoff",
        position: "Frontend Engineer",
        status: "rejected",
        salary: "2500-3500$",
        location: "Hybrid",
        link: "https://example.com",
        notes: "Rejected after test task"
    }

];