import { Group, Text } from "@mantine/core";

export default function FooterBar() {
  return (
    <Group justify="space-between" my="lg" component="footer">
      <Text size="sm" c="dimmed">© {new Date().getFullYear()} Rafael Silva</Text>
      <Text size="sm" c="dimmed">Built with React, Vite, Mantine</Text>
    </Group>
  );
}
