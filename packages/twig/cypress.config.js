import { rm } from "node:fs/promises";
import { defineConfig } from "cypress";

export default defineConfig({
  e2e: {
    baseUrl: "http://localhost:8082",
    // Default hd viewport
    viewportWidth: 1280,
    viewportHeight: 720,
    // Only applies to `cypress run`
    video: true,
    setupNodeEvents(on) {
      // Only keep the videos of specs with failures
      on("after:spec", async (_spec, results) => {
        if (results?.video && results.stats.failures === 0) {
          await rm(results.video, { force: true });
          // Cypress also leaves an empty placeholder next to the video
          await rm(results.video.replace(/\.mp4$/, "-compressed.mp4"), {
            force: true,
          });
        }
      });
    },
  },
});
