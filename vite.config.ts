import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";
import { viteSingleFile } from "vite-plugin-singlefile";

export default defineConfig({
  // 产物内联为单个 HTML；构建后由 scripts/emit-single-file.mjs
  // 搬到项目根目录并改名，用户直接双击该文件即可离线使用。
  base: "./",
  // 构建时间写进产物，方便确认「这份 HTML 是不是最新的」
  define: {
    __BUILD_STAMP__: JSON.stringify(
      new Date().toLocaleString("zh-CN", { hour12: false, month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" })
    ),
  },
  plugins: [react(), tailwindcss(), viteSingleFile()],
});
