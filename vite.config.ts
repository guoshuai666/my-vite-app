import {defineConfig} from 'vite';
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig(({mode}) => {
    return {
        plugins: [
            react(),
            tsconfigPaths()
        ],
        server: {
            port: 3000,
            open: true,
        },
        css: {
            modules: {
                localsConvention: 'camelCaseOnly',
                generateScopedName: '[name]__[local]___[hash:base64:5]'
            },
        },
        build: {
            outDir: 'dist',
            sourcemap: false, // 生产环境关闭 sourcemap
            chunkSizeWarningLimit: 1600, // 增大 chunk 大小警告限制
            rollupOptions: {
                output: {
                    manualChunks: {
                        vendor: ['react', 'react-dom']
                    }
                }
            }
        },
        define: {
            __APP_ENV__: JSON.stringify(mode),
        },
        preview: {
            port: 4173,
            open: true
        }
    }
});