import { StrictMode, useEffect } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, MemoryRouter, Route, Routes, useLocation } from "react-router";
import { Layout } from "./components/Layout";
import { Home } from "./pages/Home";
import * as P from "./pages/inner";
import "./index.css";

const preview = import.meta.env.MODE === "preview";

/** In the preview build the address bar shows #about instead of /about. */
function PreviewHash() {
  const { pathname } = useLocation();
  useEffect(() => { try { history.replaceState(null, "", `#${pathname.slice(1) || "home"}`); } catch { /* not allowed in some frames */ } }, [pathname]);
  return null;
}

const routes = (
  <Routes>
    <Route element={<Layout />}>
      <Route index element={<Home />} />
      <Route path="about" element={<P.About />} />
      <Route path="mission" element={<P.Mission />} />
      <Route path="programmes" element={<P.Programmes />} />
      <Route path="scholarships" element={<P.Scholarships />} />
      <Route path="impact" element={<P.Impact />} />
      <Route path="events" element={<P.Events />} />
      <Route path="stories" element={<P.Stories />} />
      <Route path="get-involved" element={<P.GetInvolved />} />
      <Route path="volunteer" element={<P.Volunteer />} />
      <Route path="partner" element={<P.Partner />} />
      <Route path="donate" element={<P.Donate />} />
      <Route path="contact" element={<P.Contact />} />
      <Route path="*" element={<P.NotFound />} />
    </Route>
  </Routes>
);

const from = location.hash.slice(1);
createRoot(document.getElementById("root")!).render(
  <StrictMode>
    {preview ? <MemoryRouter initialEntries={[from && from !== "home" ? `/${from}` : "/"]}><PreviewHash />{routes}</MemoryRouter> : <BrowserRouter>{routes}</BrowserRouter>}
  </StrictMode>,
);
