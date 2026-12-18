import Baftic from "./Baftic";
import { workCategories } from "@/app/work/workCategories.js";

// Follows the Cafe Srinivasa case study (Baftic.jsx + baftic.css) rather
// than the shared ProjectPage template. It still borrows ProjectPage.css for
// the header.
const category = workCategories.find((c) => c.key === "luxury-fashion");
const projectIndex = category.projects.findIndex((p) => p.slug === "baftic");
const project = category.projects[projectIndex];
const next = category.projects[projectIndex + 1] ?? null;

export const metadata = { title: `${project.name} - Plated Stories` };

const Page = () => <Baftic name={project.name} next={next} />;

export default Page;
