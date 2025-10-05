import { Card, Image, Text, Group } from "@mantine/core";
import { Link } from "react-router-dom";
import TechBadge from "./TechBadge";
import type { Project } from "@/data/projects";

/** Display a single project in a grid/list. Links to case study via slug route. */
export function ProjectCard({ p }: { p: Project }) {
  return (
    <Card withBorder radius="xl" component={Link} to={`/projects/${p.slug}`} aria-label={`Open ${p.title}`}>
      {p.cover && (
        <Card.Section>
          <Image src={p.cover} alt={`${p.title} cover`} h={200} fit="cover" />
        </Card.Section>
      )}
      <Text fw={700} mt="md">{p.title}</Text>
      <Text c="dimmed" lineClamp={2}>{p.blurb}</Text>
      <Group mt="sm" gap="xs" wrap="wrap">
        {p.tech.map((t) => <TechBadge key={t} label={t} />)}
      </Group>
      <Text size="sm" mt="sm">{p.impact}</Text>
    </Card>
  );
}
