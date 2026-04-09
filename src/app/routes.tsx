import { createBrowserRouter } from "react-router";
import Desktop1Enhanced from './components/Desktop1Enhanced';
import AboutUsPage from './components/AboutUsPage';

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Desktop1Enhanced,
  },
  {
    path: "/about",
    Component: AboutUsPage,
  },
]);
