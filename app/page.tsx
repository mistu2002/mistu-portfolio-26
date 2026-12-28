import { Home } from "@/components/home/home";
import { getProjects } from "@/app/_actions/sanity.actions";

export default async function HomePage() {
  return <Home projects={await getProjects()} />;
}
