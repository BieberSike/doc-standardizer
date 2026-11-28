/**
 * 文档预览的字体栈：所选字体只在「本机装了」时才生效，
 * 因此按字体类别补一层同类后备（衬线 → 宋/明体系，无衬线 → 黑体体系），
 * 让 macOS / Android / iOS 上也能预览到接近导出 Word 的字形气质。
 * 注意：这里只影响屏幕预览，导出 docx 写入的仍是原始字体名。
 */
const SERIF_DOC_FONTS =
  /simsun|song|fangsong|kaiti|times|georgia|cambria|garamond|serif|宋|仿宋|楷|隶|行楷|新魏|华文|方正小标宋/i;

const DOC_SERIF_FALLBACK = [
  "Songti SC",
  "Noto Serif SC",
  "Noto Serif CJK SC",
  "Source Han Serif SC",
  "STSong",
  "SimSun",
  "Times New Roman",
  "serif",
];

const DOC_SANS_FALLBACK = [
  "PingFang SC",
  "HarmonyOS Sans SC",
  "MiSans",
  "Microsoft YaHei UI",
  "Microsoft YaHei",
  "Noto Sans SC",
  "Hiragino Sans GB",
  "Heiti SC",
  "Arial",
  "sans-serif",
];

export function resolveDocFontStack(font: string): string {
  const name = font.replace(/["\\]/g, "").trim();
  const generic = name && !SERIF_DOC_FONTS.test(name) ? DOC_SANS_FALLBACK : DOC_SERIF_FALLBACK;
  // 所选字体本身已在后备列表中时去重，避免字体栈里出现两遍同名项
  const rest = generic.filter((f) => f.toLowerCase() !== name.toLowerCase());
  const stack = rest.map((f) => (/^[a-z-]+$/i.test(f) ? f : `"${f}"`));
  return [...(name ? [`"${name}"`] : []), ...stack].join(", ");
}

/** Canvas 测量的本地字体探测（无需权限、快速） */
export function runCanvasFontScan(): string[] {
  const detected: string[] = [];
  const canvas = document.createElement("canvas");
  const context = canvas.getContext("2d");
  if (context) {
    const text = "abcdefghijklmnopqrstuvwxyz0123456789拉啦哈嘛中";

    context.font = "72px monospace";
    const monoWidth = context.measureText(text).width;
    context.font = "72px sans-serif";
    const sansWidth = context.measureText(text).width;

    const candidates = [
      "HarmonyOS Sans SC", "HarmonyOS Sans", "SimSun", "Microsoft YaHei", "KaiTi",
      "FangSong", "DengXian", "SimHei", "YouYuan", "LiSu",
      "STXingkai", "STXinwei", "STHupo", "STLiti", "STCaiyun", "STXihei", "STZhongsong",
      "PingFang SC", "Hiragino Sans GB", "STHeiti", "Songti SC", "Kaiti SC", "Heiti SC",
      "Times New Roman", "Arial", "Calibri", "Georgia", "Consolas", "Courier New",
      "Verdana", "Tahoma",
    ];

    for (const font of candidates) {
      context.font = `72px "${font}", monospace`;
      const testMono = context.measureText(text).width;
      context.font = `72px "${font}", sans-serif`;
      const testSans = context.measureText(text).width;
      if ((testMono !== monoWidth || testSans !== sansWidth) && !detected.includes(font)) {
        detected.push(font);
      }
    }
  }

  if (detected.length === 0) {
    detected.push("HarmonyOS Sans SC", "SimSun", "Microsoft YaHei", "Times New Roman", "Arial");
  }
  return detected;
}

/** 深度扫描：优先 queryLocalFonts，失败时回退 Canvas 探测 */
export async function scanLocalFonts(): Promise<{ fonts: string[]; message: string }> {
  const canvasFonts = runCanvasFontScan();

  if (!("queryLocalFonts" in window)) {
    return {
      fonts: canvasFonts,
      message: `扫描完成（当前浏览器不支持读取字体列表），检测到 ${canvasFonts.length} 种可用字体`,
    };
  }

  try {
    // @ts-expect-error queryLocalFonts 是较新的浏览器 API
    const availableFonts = await window.queryLocalFonts();
    const families = Array.from(new Set(availableFonts.map((f: { family: string }) => f.family))) as string[];
    const sorted = families.filter((f) => f && f.trim() !== "").sort((a, b) => a.localeCompare(b, "zh"));

    if (sorted.length > 0) {
      return {
        fonts: Array.from(new Set([...canvasFonts, ...sorted])),
        message: `扫描完成，本机共 ${sorted.length} 种字体`,
      };
    }
    return { fonts: canvasFonts, message: `扫描完成，检测到 ${canvasFonts.length} 种常见字体` };
  } catch {
    return { fonts: canvasFonts, message: `未能读取字体列表，已检测到 ${canvasFonts.length} 种常见字体` };
  }
}
