import { AlertTriangle, CheckCircle, Download, FileText, FolderCheck, Layers, RefreshCw, Trash2 } from "lucide-react";
import { BatchFile } from "../types";

interface BatchTabProps {
  dark: boolean;
  queue: BatchFile[];
  onImportFiles: (files: File[]) => void;
  onRun: () => void;
  onExportAll: () => void;
  onExportOne: (title: string, text: string) => void;
  onRemove: (id: string) => void;
  onClear: () => void;
}

/** 表格列宽统一在此声明，表头与数据行共用同一套栅格 → 列必然对齐
 *  手机：两列两行（文件名 / 大小 在上，状态 / 操作 在下），md 起恢复四列 */
const QUEUE_GRID =
  "grid grid-cols-[minmax(0,1fr)_auto] items-center gap-x-3 gap-y-1.5 md:grid-cols-[minmax(0,1fr)_72px_140px_128px] md:gap-y-0";

export function BatchTab({
  queue,
  onImportFiles,
  onRun,
  onExportAll,
  onExportOne,
  onRemove,
  onClear,
}: BatchTabProps) {
  return (
    <div className="flex flex-col gap-5">
      <header>
        <h2 className="page-title">批量排版</h2>
        <p className="page-sub">
          一次导入多份 TXT / MD，统一做公式转换、空行清理与紧凑排版，再逐个或全部导出 Word。
        </p>
      </header>

      {/* 拖拽导入区：32px 内边距，内容三行 12px 行距 */}
      <div
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => {
          e.preventDefault();
          const files = Array.from(e.dataTransfer.files);
          if (files.length > 0) onImportFiles(files);
        }}
        className="dropzone flex cursor-pointer flex-col items-center justify-center gap-3 px-8 py-9 text-center"
        onClick={() => document.getElementById("batch-file-selector")?.click()}
      >
        <div className="grid h-11 w-11 place-items-center rounded-full bg-[var(--accent-soft)]">
          <Layers className="h-5 w-5 text-[var(--accent-fg)]" />
        </div>
        <div className="flex flex-col gap-1">
          <p className="text-[12.5px] font-semibold text-[var(--text-1)]">把文件拖到这里，或点击选择文件</p>
          <p className="text-[11px] text-[var(--text-3)]">支持 .txt 与 .md，可一次拖入多份</p>
        </div>
        <input
          id="batch-file-selector"
          type="file"
          accept=".txt,.md"
          multiple
          className="hidden"
          onChange={(e) => {
            const files = e.target.files;
            if (files && files.length > 0) onImportFiles(Array.from(files));
            e.target.value = "";
          }}
        />
      </div>

      {/* 队列 */}
      {queue.length > 0 ? (
        <div className="card overflow-hidden">
          <div
            className={`${QUEUE_GRID} hidden h-9 border-b border-[var(--border)] bg-[var(--surface-2)] px-4 text-[11.5px] font-semibold text-[var(--text-2)] md:grid`}
          >
            <div>文件名</div>
            <div className="text-right">大小</div>
            <div className="text-center">状态</div>
            <div className="text-right">操作</div>
          </div>

          <div className="list max-h-[320px] overflow-y-auto">
            {queue.map((item) => (
              <div key={item.id} className={`${QUEUE_GRID} px-4 py-2.5 transition hover:bg-[var(--surface-2)]`}>
                <div className="flex min-w-0 items-center gap-2">
                  <FileText className="h-3.5 w-3.5 shrink-0 text-[var(--accent-fg)]" />
                  <span className="truncate text-[12px] font-medium text-[var(--text-1)]">{item.name}</span>
                </div>
                <div className="mono text-right text-[11px] text-[var(--text-3)]">{item.size} KB</div>

                <div className="flex items-center justify-center">
                  {item.status === "pending" && <span className="chip chip-neutral">待处理</span>}
                  {item.status === "completed" && (
                    <span className="chip chip-success">
                      <CheckCircle className="h-3 w-3" />
                      <span>已排版</span>
                    </span>
                  )}
                  {item.status === "failed" && (
                    <span className="chip chip-danger max-w-full" title={item.error}>
                      <AlertTriangle className="h-3 w-3 shrink-0" />
                      <span className="truncate">失败：{item.error}</span>
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-end gap-1">
                  {item.status === "completed" && (
                    <button
                      onClick={() => onExportOne(item.detectedTitle, item.processedContent)}
                      className="btn btn-sm btn-accent-subtle"
                    >
                      <Download className="h-3.5 w-3.5" />
                      <span>下载</span>
                    </button>
                  )}
                  <button onClick={() => onRemove(item.id)} className="icon-btn" title="移除">
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="card flex flex-col items-center justify-center gap-2.5 px-8 py-12 text-center">
          <FolderCheck className="h-8 w-8 text-[var(--text-3)] opacity-40" />
          <span className="text-[12px] text-[var(--text-3)]">队列是空的</span>
          <p className="max-w-[420px] text-[10.5px] leading-[1.65] text-[var(--text-3)] opacity-80">
            一次处理多份作业或聊天记录时，先把文件拖到上方导入，再点“开始批量排版”。
          </p>
        </div>
      )}

      {/* 操作按钮 */}
      <div className="flex flex-col gap-3 border-t border-[var(--border)] pt-4 sm:flex-row sm:flex-wrap sm:items-center sm:justify-between">
        <button
          onClick={onClear}
          disabled={queue.length === 0}
          className="btn btn-danger-subtle w-full sm:w-auto"
        >
          <Trash2 className="h-4 w-4" />
          <span>清空队列</span>
        </button>

        <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
          <button
            onClick={onRun}
            disabled={queue.length === 0}
            className="btn btn-accent btn-lg w-full sm:w-auto"
          >
            <RefreshCw className="h-4 w-4" />
            <span>开始批量排版</span>
          </button>

          <button
            onClick={onExportAll}
            disabled={queue.filter((f) => f.status === "completed").length === 0}
            className="btn btn-success btn-lg w-full sm:w-auto"
          >
            <Download className="h-4 w-4" />
            <span>导出全部 Word</span>
          </button>
        </div>
      </div>
    </div>
  );
}
