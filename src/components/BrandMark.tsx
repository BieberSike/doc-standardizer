/**
 * 「版心」标记：纸白底 + 靛蓝纸边 + 朱红版心块。
 * 纯几何、无外链、无字体依赖，16px 下仍可分辨（框 + 一块）。
 * 与 brand/mark.svg 保持同一组坐标，改动请两处同步。
 */
type BrandMarkProps = {
  size?: number;
  className?: string;
  /** 传入后作为可访问名称；不传则视为装饰图形 */
  title?: string;
};

export function BrandMark({ size = 24, className, title }: BrandMarkProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 32 32"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <rect
        x="2.6"
        y="2.6"
        width="26.8"
        height="26.8"
        rx="3.4"
        fill="#F1EFE8"
        stroke="#1B4D8F"
        strokeWidth="2.2"
      />
      <rect x="8.4" y="8.4" width="15.2" height="15.2" rx="1.6" fill="#C0392B" />
    </svg>
  );
}
