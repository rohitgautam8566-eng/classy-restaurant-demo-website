import { resolve } from 'path';
import { defineConfig } from 'vite';

export default defineConfig({
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                about: resolve(__dirname, 'about.html'),
                menu: resolve(__dirname, 'menu.html'),
                contact: resolve(__dirname, 'contact.html'),
            },
        },
    },
});
