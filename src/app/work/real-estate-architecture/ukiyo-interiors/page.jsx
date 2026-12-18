import UkiyoInteriors from "./UkiyoInteriors";
import { workCategories } from "@/app/work/workCategories.js";

// Laid out like Kyomi (UkiyoInteriors.jsx + ukiyo-interiors.css) rather than
// the shared ProjectPage template: each project picks its own layout from
// its media.
const category = workCategories.find((c) => c.key === "real-estate-architecture");
const projectIndex = category.projects.findIndex(
  (p) => p.slug === "ukiyo-interiors"
);
const project = category.projects[projectIndex];
const next = category.projects[projectIndex + 1] ?? null;

export const metadata = { title: `${project.name} - Plated Stories` };

const Page = () => <UkiyoInteriors name={project.name} next={next} />;

export default Page;
