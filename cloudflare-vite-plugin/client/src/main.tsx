import type { AppType } from "@sample/server";
import { hc } from "hono/client";
import { StrictMode, useEffect, useState } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Link, Route, Routes } from "react-router";

const api = hc<AppType>("/");

function Home() {
  const [message, setMessage] = useState("loading...");
  useEffect(() => {
    api.api.hello
      .$get()
      .then((res) => res.json())
      .then((data) => setMessage(data.message));
  }, []);
  return <p>API: {message}</p>;
}

function About() {
  return <p>Reload this page to check the SPA fallback.</p>;
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link> | <Link to="/about">About</Link>
      </nav>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
