import { Title, Text } from "@mantine/core";
import Section from "@/components/common/Section";

export default function AboutPreview() {
  return (
    <Section id="about">
      <Title order={2} mb="sm">About</Title>
      <Text maw={720}>
        Junior software engineer focused on React + Mantine. I care about shipping delightful,
        accessible UIs and measurable outcomes. Currently leveling up testing and performance.
      </Text>
    </Section>
  );
}
