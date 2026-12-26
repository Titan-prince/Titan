import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { App } from "./App";
import "./theme.css";
import faviconUrl from "../../client/src/assets/titan-favicon.png";

const iconLink = document.querySelector<HTMLLinkElement>('link[rel="icon"]');
if (iconLink) { iconLink.href = faviconUrl; iconLink.type = "image/png"; }

const queryClient = new QueryClient();
const rootEl = document.querySelector<HTMLElement>("[data-generated-space-root]");
if (!rootEl) throw new Error("missing root element");

createRoot(rootEl).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <div className="hatch-space-root" data-generated-space-root="">
        <App />
      </div>
    </QueryClientProvider>
  </StrictMode>,
);
