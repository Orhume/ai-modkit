import { defineConfig } from "wxt";

export default defineConfig({
  modules: [],
  manifest: {
    name: "AI ModKit",
    description: "A modding framework for customizing AI application interfaces.",
    version: "0.1.0",
    permissions: ["storage"],
    host_permissions: ["https://chatgpt.com/*"],
  },
});
