import { Container } from "@mantine/core";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import HeaderNav from "./HeaderNav";
import FooterBar from "./Footer";
import Home from "@/pages/Home";
import Project from "@/pages/Project";

const router = createBrowserRouter([
  { path: "/", element: <Home /> },
  { path: "/projects/:slug", element: <Project /> },
]);

export default function AppShell() {
  return (
    <Container size="lg" px="md">
      <HeaderNav />
      <RouterProvider router={router} />
      <FooterBar />
    </Container>
  );
}
