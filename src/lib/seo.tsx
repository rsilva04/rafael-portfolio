import { Helmet } from "react-helmet-async";

export function SEO({
  title = "Rafael Silva — Frontend Developer",
  description = "I build fast, accessible React UI with Mantine, TypeScript, and a product mindset.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:type" content="website" />
    </Helmet>
  );
}
