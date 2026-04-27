export function Header() {
  return (
    <div className="px-5 pt-6 pb-2 flex items-center justify-between bg-surface">
      <div>
        <p className="text-xs font-medium text-secondary">Deliver to</p>
        <div className="flex items-center gap-1 mt-0.5">
          <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
          </svg>
          <span className="text-sm font-semibold text-on-surface">New York, USA</span>
          <svg className="w-4 h-4 text-on-surface-variant" fill="currentColor" viewBox="0 0 24 24">
            <path d="M7 10l5 5 5-5z"/>
          </svg>
        </div>
      </div>
      <div className="w-10 h-10 rounded-full bg-secondary-container overflow-hidden flex items-center justify-center">
        <svg className="w-6 h-6 text-secondary" fill="currentColor" viewBox="0 0 24 24">
          <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
        </svg>
      </div>
    </div>
  );
}
