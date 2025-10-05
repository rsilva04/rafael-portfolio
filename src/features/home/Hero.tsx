import { Button, Group, Text, Title } from "@mantine/core";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      aria-label="Introduction"
    >
      <Title order={1} mb="sm">Rafael Silva — Frontend Developer</Title>
      <Text c="dimmed" maw={720}>
        I build fast, accessible React UI with Mantine, TypeScript, and a product mindset.
      </Text>
      <Group mt="md">
        <Button component="a" href="#projects">View Projects</Button>
        <Button variant="light" component="a" href="#contact">Contact</Button>
      </Group>
    </motion.section>
  );
}
