import Kyomi from "./Kyomi";
import { workCategories } from "@/app/work/workCategories.js";

// Follows the Cafe Srinivasa case study (Kyomi.jsx + kyomi.css) rather than
// the shared ProjectPage template. It still borrows ProjectPage.css for the
// header.
const category = workCategories.find((c) => c.key === "luxury-fashion");
const projectIndex = category.projects.findIndex((p) => p.slug === "kyomi");
const project = category.projects[projectIndex];
const next = category.projects[projectIndex + 1] ?? null;

export const metadata = { title: `${project.name} - Plated Stories` };

const Page = () => <Kyomi name={project.name} next={next} />;

export default Page;
