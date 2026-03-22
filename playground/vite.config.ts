import { defineConfig } from "vite";
import path from "path";

export default defineConfig({
    root: "./browser",
    resolve: {
        alias: {
            "@shared": path.resolve(__dirname, "./shared.ts"),
        },
    },
});
