import { defineConfig, loadEnv } from 'vite';
import vue from '@vitejs/plugin-vue';
import { fileURLToPath, URL } from 'node:url';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  // 加载对应 mode 下的 .env 文件（.env.development / .env.production）
  const env = loadEnv(mode, process.cwd(), '');

  return {
    plugins: [vue()],
    resolve: {
      alias: {
        '@': fileURLToPath(new URL('./src', import.meta.url)),
      },
    },
    server: {
      port: 8080,
      // 开发环境把 /api 代理到后端（前端代码里 axios.baseURL 直接用 VITE_APP_SERVER，
      // 这里也保留一份代理能力以备后用）
      proxy: {
        '/api': {
          target: env.VITE_APP_SERVER || 'http://127.0.0.1:8880',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    build: {
      outDir: 'dist',
      sourcemap: false,
      // 分包策略：vue 生态单独打包
      rollupOptions: {
        output: {
          manualChunks: {
            vue: ['vue', 'vue-router', 'vuex'],
            antd: ['ant-design-vue', '@ant-design/icons-vue'],
          },
        },
      },
    },
  };
});
