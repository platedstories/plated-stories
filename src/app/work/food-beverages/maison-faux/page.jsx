import MaisonFaux from "./MaisonFaux";
import { workCategories } from "@/app/work/workCategories.js";

// Like Cafe Toh and Hive Cafe, this project has diverged from the shared
// ProjectPage template and owns its layout (MaisonFaux.jsx +
// maison-faux.css) - nothing here is shared, so the other project pages are
// unaffected by changes to it.
const category = workCategories.find((c) => c.key === "food-beverages");
const projectIndex = category.projects.findIndex((p) => p.slug === "maison-faux");
const project = category.projects[projectIndex];
const next = category.projects[projectIndex + 1] ?? null;

export const metadata = { title: `${project.name} - Plated Stories` };

const Page = () => <MaisonFaux name={project.name} next={next} />;

export default Page;
