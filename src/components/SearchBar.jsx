export function SearchBar() {
  return (
    <div className="mx-5 my-3">
      <div className="flex items-center bg-secondary-container rounded-full px-4 py-3 gap-3">
        <svg className="w-5 h-5 text-secondary flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
          <circle cx="11" cy="11" r="8"/>
          <path d="m21 21-4.35-4.35"/>
        </svg>
        <input
          type="text"
          placeholder="Search dishes, restaurants..."
          className="flex-1 bg-transparent text-sm text-on-surface placeholder-secondary outline-none font-sans"
        />
        <button className="w-8 h-8 rounded-full bg-primary flex items-center justify-center flex-shrink-0">
          <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
            <path d="M10 18h4v-2h-4v2zM3 6v2h18V6H3zm3 7h12v-2H6v2z"/>
          </svg>
        </button>
      </div>
    </div>
  );
}
