import Midash from "./Midash";
import { workCategories } from "@/app/work/workCategories.js";

// Laid out like Baftic (Midash.jsx + midash.css) rather than the shared
// ProjectPage template. It still borrows ProjectPage.css for the header.
const category = workCategories.find((c) => c.key === "luxury-fashion");
const projectIndex = category.projects.findIndex((p) => p.slug === "midash");
const project = category.projects[projectIndex];
const next = category.projects[projectIndex + 1] ?? null;

export const metadata = { title: `${project.name} - Plated Stories` };

const Page = () => <Midash name={project.name} next={next} />;

export default Page;
