import Home from "./components/Home";
import About from "./components/About";
import Contact from "./components/Contact";

const router = [
  {
    path: "/",
    Component: Home
  },
  {
    path: "/about",
    Component: About
  },
  {
    path: "/contact",
    Component: Contact
  }
];

export default router;