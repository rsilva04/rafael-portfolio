import type { MantineThemeOverride } from "@mantine/core";

export const theme: MantineThemeOverride = {
  fontFamily: "Inter, system-ui, Avenir, Helvetica, Arial, sans-serif",
  primaryColor: "blue",
  colors: {
    blue: ['#eef6ff','#d9eaff','#b4d4ff','#8cbcff','#68a5ff','#4f93ff','#3c86ff','#2e78f2','#2569d6','#1e58b3'],
  },
  headings: { fontWeight: "700" },
  defaultRadius: "lg",
  breakpoints: { xs: "30em", sm: "36em", md: "48em", lg: "62em", xl: "80em" }
};
