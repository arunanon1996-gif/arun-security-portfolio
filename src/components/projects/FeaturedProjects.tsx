import ProjectCard from "./ProjectCard";
import { projects } from "@/data/projects";
import Reveal from "@/components/ui/Reveal";

export default function FeaturedProjects() {
  return (
    <section id="projects"
      className="
      py-20
      bg-slate-50
      "
    >
	<Reveal>

      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center">

          <p className="text-blue-600 font-medium">
            FEATURED PROJECTS
          </p>

          <h2
  className="
  mt-4
  text-5xl
  md:text-6xl
  font-bold
  text-slate-900
  "
>
  Building Secure Products
  <span className="text-blue-600">
    {" "}In Action
  </span>
</h2>

          <p
            className="
            mt-6
            text-xl
            text-slate-500
            "
          >
            Selected projects demonstrating
            product thinking, security engineering,
            and technical leadership.
          </p>

        </div>

        <div
          className="
          mt-20
          grid
          lg:grid-cols-3
          gap-8
          "
        >
          {projects.map((project) => (
            <ProjectCard
              key={project.id}
              {...project}
            />
          ))}
        </div>

      </div>
	  </Reveal>

    </section>
  );
}