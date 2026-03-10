import { getPosts } from "@/utils/utils";
import { Column } from "@once-ui-system/core";
import { ProjectCard } from "@/components";

interface ProjectsProps {
  range?: [number, number?];
  exclude?: string[];
}

// Custom project order - most impressive first
const PROJECT_ORDER = [
  "traveldash",
  "macos-portfolio",
  "zoom-clone",
  "habit-tracker",
  "chocolate-gsap",
  "gsap-animations",
];

export function Projects({ range, exclude }: ProjectsProps) {
  let allProjects = getPosts(["src", "app", "work", "projects"]);

  // Exclude by slug (exact match)
  if (exclude && exclude.length > 0) {
    allProjects = allProjects.filter((post) => !exclude.includes(post.slug));
  }

  // Sort by custom order, fallback to date for any new projects
  const sortedProjects = allProjects.sort((a, b) => {
    const indexA = PROJECT_ORDER.indexOf(a.slug);
    const indexB = PROJECT_ORDER.indexOf(b.slug);
    
    // If both projects are in custom order, use that
    if (indexA !== -1 && indexB !== -1) {
      return indexA - indexB;
    }
    // If only one is in custom order, prioritize it
    if (indexA !== -1) return -1;
    if (indexB !== -1) return 1;
    // Fallback to date sorting for new/unordered projects
    return new Date(b.metadata.publishedAt).getTime() - new Date(a.metadata.publishedAt).getTime();
  });

  const displayedProjects = range
    ? sortedProjects.slice(range[0] - 1, range[1] ?? sortedProjects.length)
    : sortedProjects;

  return (
    <Column fillWidth gap="xl" marginBottom="40" paddingX="l">
      {displayedProjects.map((post, index) => (
        <ProjectCard
          priority={index < 2}
          key={post.slug}
          href={`/work/${post.slug}`}
          images={post.metadata.images}
          title={post.metadata.title}
          description={post.metadata.summary}
          content={post.content}
          avatars={post.metadata.team?.map((member) => ({ src: member.avatar })) || []}
          link={post.metadata.link || ""}
        />
      ))}
    </Column>
  );
}
