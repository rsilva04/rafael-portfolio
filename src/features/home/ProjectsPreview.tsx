import { SimpleGrid, Title } from "@mantine/core";
import Section from "@/components/common/Section";
import { projects } from "@/data/projects";
import { ProjectCard } from "@/components/common/ProjectCard";

export default function ProjectsPreview() {
  return (
    <Section id="projects">
      <Title order={2} mb="sm">Projects</Title>
      <SimpleGrid cols={{ base: 1, sm: 2 }} spacing="md">
        {projects.map((p) => (<ProjectCard key={p.slug} p={p} />))}
      </SimpleGrid>
    </Section>
  );
}
