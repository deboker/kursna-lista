import React from "react";
import { createRoot, hydrateRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import SiteRoutes from "./SiteRoutes";
import "./index.css";

const container = document.getElementById("root");
const site = <React.StrictMode><BrowserRouter><SiteRoutes /></BrowserRouter></React.StrictMode>;
if (container.hasChildNodes()) hydrateRoot(container, site);
else createRoot(container).render(site);
