export default defineContentScript({
  matches: ["https://chatgpt.com/*"],
  runAt: "document_idle",

  main() {
    console.info("[AI ModKit] ChatGPT page detected. Adapter integration is not implemented yet.");
  },
});
