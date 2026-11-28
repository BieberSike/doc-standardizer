import { ShieldCheck } from "lucide-react";
import { BrandMark } from "../BrandMark";

/** 「关于」分类：品牌、版本与运行信息 */
export function AboutPane() {
  const rows = [
    { k: "应用名称", v: "版心 · 文档排版" },
    { k: "版本", v: "2.1.0" },
    { k: "构建", v: __BUILD_STAMP__ },
    { k: "运行方式", v: "纯本地离线 · 单文件 HTML" },
    { k: "数据流向", v: "不上传、不联网、无后台服务" },
    { k: "技术栈", v: "React + Vite + docx（OMML 原生公式）" },
  ];

  const abilities = [
    "LaTeX 公式 → Word 原生公式（可双击编辑）",
    "化学式 / 离子 → Word 真实上下标",
    "题目分级：■ 大题 / ◆ 小题 / ▸ 小问",
    "清除 AI 客套话、压缩空白与分隔标号",
    "Markdown 表格 / 列表 → Word 原生格式",
  ];

  return (
    <div className="flex flex-col gap-5">
      <header className="pane-head">
        <h2>关于</h2>
        <p>把 AI 对话里的作业文本整理成排版紧凑、可直接打印的 Word 文档。</p>
      </header>

      <section className="set-group">
        <div className="set-group-label">品牌</div>
        <div className="set-card">
          <div className="set-row">
            <div className="set-row-main flex items-center gap-3">
              <BrandMark size={40} className="shrink-0" />
              <div className="min-w-0">
                <div className="text-[15px] font-semibold leading-[1.2] text-[var(--text-1)]">
                  版心
                </div>
                <div className="mono mt-0.5 text-[10px] tracking-[0.16em] text-[var(--text-3)]">
                  BANXIN
                </div>
              </div>
            </div>
          </div>
          <div className="set-row">
            <div className="set-row-main">
              <p className="text-[11.5px] leading-[1.75] text-[var(--text-2)]">
                {"版心是印刷术语，指页面上正文实际占的那一块，四周的留白叫页边距。这个工具做的就是把它重新排好：去掉客套话、压紧行距、公式归位，一页放得下就不排两页。"}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="set-group">
        <div className="set-group-label">应用信息</div>
        <div className="set-card">
          {rows.map((row) => (
            <div key={row.k} className="set-row">
              <div className="set-row-main">
                <div className="set-row-title">{row.k}</div>
              </div>
              <div className="set-row-ctl">
                <span className="mono text-right text-[11.5px] text-[var(--text-2)]">{row.v}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="set-group">
        <div className="set-group-label">主要功能</div>
        <div className="set-card">
          <div className="set-row items-start">
            <div className="set-row-main">
              <ul className="flex flex-col gap-1.5 text-[11.5px] text-[var(--text-2)]">
                {abilities.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <ShieldCheck className="mt-[1px] h-3.5 w-3.5 shrink-0 text-[var(--accent)]" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
