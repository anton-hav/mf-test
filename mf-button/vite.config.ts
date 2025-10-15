import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
import type { ConfigEnv } from "vite";

export default defineConfig(({ mode }: ConfigEnv) => ({
    build: {
        sourcemap: mode === "development" || true,
    },
    plugins: [
        react({
            babel: {
                // plugins: [["babel-plugin-react-compiler"]],
            },
        }),
        federation({
            name: "mf_button",
            filename: "remoteEntry.js",
            exposes: {
                "./Button": "./src/Button",
                "./stores/buttonStore": "./src/stores/buttonStore",
            },
            shared: ["react", "react-dom", "jotai"],
        }),
    ],
}));
