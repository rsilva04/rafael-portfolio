import { Anchor, Group, Text } from "@mantine/core";
import { socials } from "@/data/socials";

export default function ContactForm() {
  return (
    <Group id="contact" mt="xl" wrap="wrap">
      <Text fw={600}>Let’s talk:</Text>
      {socials.map((s) => (
        <Anchor key={s.label} href={s.href} target={s.href.startsWith("http") ? "_blank" : undefined} rel="noreferrer">
          {s.label}
        </Anchor>
      ))}
    </Group>
  );
}
