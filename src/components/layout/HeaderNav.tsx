import { Group, Anchor, Stack, Title } from "@mantine/core";

export default function HeaderNav() {
  // Minimal header. Add active link states or a burger menu later.
  return (
    <Stack gap="xs" my="lg" component="header">
      <Title order={3}>Rafael Silva</Title>
      <Group gap="md">
        <Anchor href="/">Home</Anchor>
        <Anchor href="#projects">Projects</Anchor>
        <Anchor href="#about">About</Anchor>
        <Anchor href="#contact">Contact</Anchor>
      </Group>
    </Stack>
  );
}
