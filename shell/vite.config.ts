import { ConfigEnv, defineConfig, loadEnv } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig(({ mode }: ConfigEnv) => {
    const env = loadEnv(mode, process.cwd(), "VITE_");
    const mfButtonUrl = process.env.VITE_MF_BUTTON_URL ?? env.VITE_MF_BUTTON_URL;

    return ({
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
                name: "shell",
                remotes: {
                    mf_button: mfButtonUrl ?? "",
                },
                shared: ["react", "react-dom"],
            })
        ]
    });
});
