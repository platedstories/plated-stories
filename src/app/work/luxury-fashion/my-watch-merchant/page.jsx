import MyWatchMerchant from "./MyWatchMerchant";
import { workCategories } from "@/app/work/workCategories.js";

// Laid out like Kyomi (MyWatchMerchant.jsx + my-watch-merchant.css) rather
// than the shared ProjectPage template: each series picks its own layout
// from its media.
const category = workCategories.find((c) => c.key === "luxury-fashion");
const projectIndex = category.projects.findIndex(
  (p) => p.slug === "my-watch-merchant"
);
const project = category.projects[projectIndex];
const next = category.projects[projectIndex + 1] ?? null;

export const metadata = { title: `${project.name} - Plated Stories` };

const Page = () => <MyWatchMerchant name={project.name} next={next} />;

export default Page;
