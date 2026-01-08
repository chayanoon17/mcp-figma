'use client';

export default function Header() {
  return (
    <header className="h-16 flex items-center justify-between px-6">
      {/* Search */}
      <div className="relative">
        <input
          type="text"
          placeholder="Search"
          className="w-[625px] h-8 bg-input rounded-md px-4 text-xs text-dark placeholder:text-dark/30 outline-none focus:ring-2 focus:ring-primary/20 transition-all"
        />
        <SearchIcon className="absolute right-4 top-1/2 -translate-y-1/2 text-muted/50" />
      </div>

      {/* Account Info */}
      <div className="flex items-center gap-6">
        {/* Notification */}
        <div className="relative cursor-pointer">
          <BellIcon />
          <span className="absolute -top-1 -right-1 w-2 h-2 bg-accent-red rounded-full border-2 border-white" />
        </div>

        {/* Profile */}
        <div className="flex items-center gap-3 cursor-pointer">
          <div className="w-8 h-8 rounded-full bg-[#FFE6CC] flex items-center justify-center">
            <span className="text-base">🍔</span>
          </div>
          <span className="text-xs text-dark">Delicious Burger</span>
          <ChevronDownIcon />
        </div>
      </div>
    </header>
  );
}

function SearchIcon({ className }: { className?: string }) {
  return (
    <svg width="12" height="12" viewBox="0 0 12 12" fill="none" className={className}>
      <circle cx="5.5" cy="5.5" r="4" stroke="currentColor" strokeWidth="1.5" />
      <path d="M8.5 8.5L11 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function BellIcon() {
  return (
    <svg width="16" height="20" viewBox="0 0 16 20" fill="none">
      <path
        d="M12 7a4 4 0 10-8 0c0 4.42-2 6-2 6h12s-2-1.58-2-6zM9.387 17a1.994 1.994 0 01-2.774 0"
        stroke="#B0C3CC"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" className="opacity-50">
      <path d="M6 8l4 4 4-4" stroke="#1F384C" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

