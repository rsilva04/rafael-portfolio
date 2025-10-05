import { Box } from "@mantine/core";
import { ReactNode } from "react";

/** Layout helper so sections have consistent spacing + landmarks */
export default function Section({
  id,
  children,
}: {
  id?: string;
  children: ReactNode;
}) {
  return (
    <Box id={id} component="section" my="xl">
      {children}
    </Box>
  );
}
