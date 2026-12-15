import { createFileRoute } from "@tanstack/react-router";

// The whole app is the self-contained static page in /docs (also served by GitHub Pages).
// It is embedded here unchanged so there is only one implementation.
import appHtml from "../../docs/index.html?raw";

const title = "RICE Prioritization Tool — Prioritize with confidence";
const description =
  "Calculate RICE scores, compare product features, and rank your backlog with the RICE framework.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <iframe
      title="RICE Prioritization Tool"
      srcDoc={appHtml}
      className="fixed inset-0 block h-full w-full border-0"
    />
  );
}
