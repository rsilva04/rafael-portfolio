import { List, ThemeIcon, Title } from "@mantine/core";
import { IconCheck } from "@tabler/icons-react";
import Section from "@/components/common/Section";

export default function Highlights() {
  return (
    <Section>
      <Title order={2} mb="sm">Highlights</Title>
      <List
        spacing="xs"
        icon={<ThemeIcon variant="light" size={24} radius="xl"><IconCheck size={16} /></ThemeIcon>}
      >
        <List.Item>Bulletproof mobile UI patterns (SSR-safe, no flashes)</List.Item>
        <List.Item>Accessibility-first (focus states, contrast, reduced motion)</List.Item>
        <List.Item>Performance-minded (Lighthouse 95+, lazy-images, code-splitting)</List.Item>
      </List>
    </Section>
  );
}
