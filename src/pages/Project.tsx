import { useParams, Navigate } from "react-router-dom";
import { projects } from "@/data/projects";
import { Title, Text, Stack, Image } from "@mantine/core";
import { SEO } from "@/lib/seo";

/**
 * Case study page template — follow STAR++
 * Situation → Task → Action → Result (numbers) → Reflection.
 * Replace the placeholder copy per project.
 */
export default function Project() {
  const { slug } = useParams();
  const p = projects.find((x) => x.slug === slug);
  if (!p) return <Navigate to="/" replace />;

  return (
    <>
      <SEO title={`${p.title} — Rafael Silva`} description={p.blurb} />
      <Stack>
        <Title order={2}>{p.title}</Title>
        {p.cover && <Image src={p.cover} alt={`${p.title} cover`} radius="md" />}
        <Text><strong>Situation:</strong> Brief context of the problem.</Text>
        <Text><strong>Task:</strong> What you needed to achieve.</Text>
        <Text><strong>Action:</strong> Key steps (bullets), link PRs or code snippets.</Text>
        <Text fw={600}><strong>Result:</strong> {p.impact}</Text>
        <Text c="dimmed"><strong>Reflection:</strong> What you’d improve next.</Text>
      </Stack>
    </>
  );
}
