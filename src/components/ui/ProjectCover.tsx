import type { Project } from "../../data/portfolio-data";
import { orgTone } from "./org-tone";

/** Screenshot when there is one; otherwise an abstract cover, so no UI is faked. */
const ProjectCover = ({ project, className = "" }: { project: Project; className?: string }) => {
  const image = project.images[0];

  if (image) {
    const fit = image.fit === "contain" ? "bg-black object-contain p-3" : "object-cover object-top";
    return <img src={image.src} alt={image.alt} loading="lazy" decoding="async" className={`h-full w-full ${fit} ${className}`} />;
  }

  return (
    <div className={`grain relative h-full w-full overflow-hidden ${orgTone[project.org]} ${className}`} aria-hidden="true">
      <span className="absolute -right-10 -top-12 size-56 rounded-full bg-cream/45" />
      <span className="absolute -bottom-14 left-6 size-44 rotate-12 rounded-[2.5rem] bg-clay/70" />
      <span className="absolute inset-0 grid place-items-center px-8 text-center font-display text-3xl font-extrabold leading-tight text-ink sm:text-4xl">
        {project.stack.slice(0, 3).join(" · ")}
      </span>
    </div>
  );
};

export default ProjectCover;
