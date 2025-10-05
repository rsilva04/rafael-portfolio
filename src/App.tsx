/**
 * App mounts Mantine provider, Notifications, and the AppShell (routing + container).
 * Keep this tiny. All layout lives in AppShell.
 */
import { MantineProvider } from "@mantine/core";
import { Notifications } from "@mantine/notifications";
import { HelmetProvider } from "react-helmet-async";
import AppShell from "@/components/layout/AppShell";
import { theme } from "@/styles/theme";
import "@/styles/globals.css";

export default function App() {
  return (
    <HelmetProvider>
      <MantineProvider theme={theme} defaultColorScheme="light">
        <Notifications />
        <AppShell />
      </MantineProvider>
    </HelmetProvider>
  );
}
