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
      className={`overflow-hidden rounded-lg border border-hairline bg-card shadow-[0_24px_80px_-36px_rgba(0,0,0,0.85)] ${className}`}
      {...props}
    >
      <div className="flex items-center gap-2 border-b border-hairline bg-card-2/95 px-3 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-red/80" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-orange/80" aria-hidden="true" />
        <span className="h-2.5 w-2.5 rounded-full bg-terminal-green/80" aria-hidden="true" />
        {title ? (
          <span className="ml-2 truncate font-mono text-[11px] tracking-wide text-muted">
            {title}
          </span>
        ) : null}
      </div>
      <div className={bodyClassName}>{children}</div>
    </Tag>
  )
}
