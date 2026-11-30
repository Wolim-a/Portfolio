export default function BrowserFrame({ children }) {
  return (
    <div className="frame">
      <div className="flex gap-1.5 border-b border-bd px-3 py-2" aria-hidden="true">
        <i className="h-[9px] w-[9px] rounded-full bg-bd" />
        <i className="h-[9px] w-[9px] rounded-full bg-bd" />
        <i className="h-[9px] w-[9px] rounded-full bg-bd" />
      </div>
      {children}
    </div>
  )
}
