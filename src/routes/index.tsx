import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [{ title: "Mini" }, { name: "description", content: "Mini, your own AI assistant." }] }),
  component: Index,
});

function Index() {
  return <iframe src="/mini.html" title="Mini" className="fixed inset-0 h-screen w-screen border-0" />;
}
