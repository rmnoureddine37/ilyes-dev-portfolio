export default function WindowFrame({
  children,
  title,
  className = '',
  bodyClassName = '',
  as: Tag = 'div',
  ...props
}) {
  return (
    <Tag
      className={`overflow-hidden rounded-xl border border-hairline bg-card shadow-[0_20px_60px_-30px_rgba(0,0,0,0.65)] ${className}`}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-hairline bg-card-2 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF6B6B]/80" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FFB020]/80" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#4ADE80]/80" aria-hidden="true" />
        {title ? (
          <span className="ml-2 truncate font-mono text-[11px] text-muted">{title}</span>
        ) : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </Tag>
  )
}
