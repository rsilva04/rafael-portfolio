import { Stack } from "@mantine/core";
import { SEO } from "@/lib/seo";
import Hero from "@/features/home/Hero";
import Highlights from "@/features/home/Highlights";
import ProjectsPreview from "@/features/home/ProjectsPreview";
import AboutPreview from "@/features/home/AboutPreview";
import ContactForm from "@/features/contact/ContactForm";

export default function Home() {
  return (
    <>
      <SEO />
      <Stack gap="xl">
        <Hero />
        <Highlights />
        <ProjectsPreview />
        <AboutPreview />
        <ContactForm />
      </Stack>
    </>
  );
}
