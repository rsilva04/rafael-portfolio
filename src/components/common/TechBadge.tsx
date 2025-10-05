import { Badge } from "@mantine/core";
export default function TechBadge({ label }: { label: string }) {
  return <Badge variant="light">{label}</Badge>;
}
