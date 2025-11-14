export type JobLevel = "Junior" | "Middle" | "Senior";

export interface Job {
    id: number;
    title: string;
    company: string;
    level: JobLevel;
    salary: string;
    location: string;
    stack: string[];
    type: "Frontend" | "Backend" | "Fullstack" | "DevOps" | "Design" | string;
    description: string;
}