import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { copyFileSync, mkdirSync, existsSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
var __dirname = dirname(fileURLToPath(import.meta.url));
var srcImage = resolve(__dirname, 'src/assets/images/WhatsApp_Image_2026-06-19_at_12.54.04_AM.jpeg');
var destImage = resolve(__dirname, 'public/profile.jpeg');
function copyProfileImage() {
    try {
        if (existsSync(srcImage)) {
            mkdirSync(resolve(__dirname, 'public'), { recursive: true });
            copyFileSync(srcImage, destImage);
        }
    }
    catch (_a) { }
}
export default defineConfig({
    plugins: [
        react(),
        {
            name: 'copy-profile-image',
            buildStart: copyProfileImage,
            configureServer: copyProfileImage,
        },
    ],
    server: { host: true, port: 5173 },
});
