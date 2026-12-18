import { ViewFrame } from "@/components/media/ViewFrame";
import { LogoMark } from "@/components/ui/Logo";
import { RemoteImage } from "@/components/ui/RemoteImage";
import { parseVideo } from "@/lib/video";
import type { Project } from "@/lib/types";

/** The large frame on a project page: the film when there is a link, else the cover, else a "coming soon" note. */
export function ProjectMedia({ project }: { project: Project }) {
  const video = parseVideo(project.video);
  const still = project.category === "Photography";
  return (
    <ViewFrame className="aspect-video max-md:aspect-[4/5]">
      {video?.kind === "embed" && (
        <iframe
          src={video.src}
          title={`${project.title}, film`}
          loading="lazy"
          allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="absolute inset-3 z-[3] size-[calc(100%-1.5rem)] border-0"
        />
      )}
      {video?.kind === "file" && (
        <video controls preload="none" poster={project.image || undefined} className="absolute inset-3 z-[3] size-[calc(100%-1.5rem)] bg-canvas object-contain">
          <source src={video.src} />
        </video>
      )}
      {!video && project.image && <RemoteImage src={project.image} alt={`${project.title} for ${project.client}`} className="absolute inset-0 size-full object-cover" />}
      {!video && !project.image && (
        <div className="absolute left-1/2 top-1/2 z-[2] -translate-x-1/2 -translate-y-1/2 text-center text-small text-body">
          <LogoMark className="mx-auto mb-3.5 w-[84px]" sizes="84px" />
          {still ? "Cover image" : "Project film"} coming soon
        </div>
      )}
    </ViewFrame>
  );
}
