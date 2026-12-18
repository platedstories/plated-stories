import Vora from "./Vora";
import { workCategories } from "@/app/work/workCategories.js";

// One film, so Vora owns a lean layout (Vora.jsx + vora.css) rather than
// the shared ProjectPage template or the chapter-by-chapter studies.
const category = workCategories.find((c) => c.key === "real-estate-architecture");
const projectIndex = category.projects.findIndex((p) => p.slug === "vora");
const project = category.projects[projectIndex];
const next = category.projects[projectIndex + 1] ?? null;

export const metadata = { title: `${project.name} - Plated Stories` };

const Page = () => <Vora name={project.name} next={next} />;

export default Page;
