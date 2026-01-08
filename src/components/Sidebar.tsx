'use client';

import { useState } from 'react';

const menuItems = [
  { id: 'dashboard', label: 'Dashboard', icon: ChartIcon, active: true },
  { id: 'order', label: 'Food Order', icon: BuyIcon, active: false },
  { id: 'menu', label: 'Manage Menu', icon: DocumentIcon, active: false },
  { id: 'review', label: 'Customer Review', icon: ChatIcon, active: false },
];

const otherItems = [
  { id: 'settings', label: 'Settings', icon: SettingIcon },
  { id: 'payment', label: 'Payment', icon: WalletIcon },
  { id: 'accounts', label: 'Accounts', icon: ProfileIcon },
  { id: 'help', label: 'Help', icon: InfoIcon },
];

export default function Sidebar() {
  const [activeMenu, setActiveMenu] = useState('dashboard');

  return (
    <aside className="w-60 h-screen bg-sidebar fixed left-0 top-0 flex flex-col">
      {/* Logo */}
      <div className="flex items-center gap-2 px-10 py-5">
        <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
          <span className="text-white text-xs font-bold">G</span>
        </div>
        <span className="text-primary font-bold text-xs tracking-wide">GOODFOOD</span>
      </div>

      {/* Separator */}
      <div className="h-px bg-border-light/40 mx-0" />

      {/* Menu Section */}
      <div className="px-5 pt-10">
        <span className="text-label/50 text-[11px] tracking-widest">MENU</span>
        
        <nav className="mt-6 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveMenu(item.id)}
              className={`w-full flex items-center gap-3 px-5 py-3 rounded-md transition-all ${
                activeMenu === item.id
                  ? 'bg-primary-light/10'
                  : 'hover:bg-primary-light/5'
              }`}
            >
              <item.icon active={activeMenu === item.id} />
              <span
                className={`text-xs ${
                  activeMenu === item.id
                    ? 'text-primary font-medium'
                    : 'text-muted/60'
                }`}
              >
                {item.label}
              </span>
            </button>
          ))}
        </nav>

        {/* Others Section */}
        <div className="mt-8">
          <span className="text-label/50 text-[11px] tracking-widest">OTHERS</span>
          
          <nav className="mt-6 space-y-2">
            {otherItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center gap-3 px-5 py-3 rounded-md transition-all ${
                  activeMenu === item.id
                    ? 'bg-primary-light/10'
                    : 'hover:bg-primary-light/5'
                }`}
              >
                <item.icon active={activeMenu === item.id} />
                <span
                  className={`text-xs ${
                    activeMenu === item.id
                      ? 'text-primary font-medium'
                      : 'text-muted/60'
                  }`}
                >
                  {item.label}
                </span>
              </button>
            ))}
          </nav>
        </div>
      </div>
    </aside>
  );
}

// Icons
function ChartIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2" y="10" width="3" height="6" rx="1" fill={active ? '#707FDD' : '#A6ABC8'} />
      <rect x="7.5" y="6" width="3" height="10" rx="1" fill={active ? '#707FDD' : '#A6ABC8'} />
      <rect x="13" y="2" width="3" height="14" rx="1" fill={active ? '#707FDD' : '#A6ABC8'} />
    </svg>
  );
}

function BuyIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M5.25 16.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM13.5 16.5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zM1.5 1.5h2.25l1.68 8.39a1.5 1.5 0 001.5 1.11h7.32a1.5 1.5 0 001.5-1.11L17.25 4.5H4.5"
        stroke={active ? '#707FDD' : '#A6ABC8'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function DocumentIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M10.5 1.5H4.5a1.5 1.5 0 00-1.5 1.5v12a1.5 1.5 0 001.5 1.5h9a1.5 1.5 0 001.5-1.5V6l-4.5-4.5z"
        stroke={active ? '#707FDD' : '#A6ABC8'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path d="M10.5 1.5V6H15" stroke={active ? '#707FDD' : '#A6ABC8'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M6 9h6M6 12h6" stroke={active ? '#707FDD' : '#A6ABC8'} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

function ChatIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M15.75 11.25a1.5 1.5 0 01-1.5 1.5H5.25l-3 3V3.75a1.5 1.5 0 011.5-1.5h10.5a1.5 1.5 0 011.5 1.5v7.5z"
        stroke={active ? '#707FDD' : '#A6ABC8'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function SettingIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="9" r="2.25" stroke={active ? '#707FDD' : '#A6ABC8'} strokeWidth="1.5" />
      <path
        d="M14.55 11.25a1.125 1.125 0 00.225 1.238l.041.04a1.365 1.365 0 11-1.93 1.931l-.041-.04a1.125 1.125 0 00-1.238-.226 1.125 1.125 0 00-.682 1.03v.116a1.364 1.364 0 11-2.728 0v-.061a1.125 1.125 0 00-.736-1.03 1.125 1.125 0 00-1.238.225l-.04.041a1.365 1.365 0 11-1.931-1.93l.04-.041a1.125 1.125 0 00.226-1.238 1.125 1.125 0 00-1.03-.682h-.116a1.364 1.364 0 110-2.728h.061a1.125 1.125 0 001.03-.736 1.125 1.125 0 00-.225-1.238l-.041-.04a1.365 1.365 0 111.93-1.931l.041.04a1.125 1.125 0 001.238.226h.054a1.125 1.125 0 00.682-1.03v-.116a1.364 1.364 0 112.728 0v.061a1.125 1.125 0 00.682 1.03 1.125 1.125 0 001.238-.225l.04-.041a1.365 1.365 0 111.931 1.93l-.04.041a1.125 1.125 0 00-.226 1.238v.054a1.125 1.125 0 001.03.682h.116a1.364 1.364 0 010 2.728h-.061a1.125 1.125 0 00-1.03.682z"
        stroke={active ? '#707FDD' : '#A6ABC8'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function WalletIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <path
        d="M15 5.25H3a1.5 1.5 0 00-1.5 1.5v7.5a1.5 1.5 0 001.5 1.5h12a1.5 1.5 0 001.5-1.5v-7.5a1.5 1.5 0 00-1.5-1.5z"
        stroke={active ? '#707FDD' : '#A6ABC8'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
      <path
        d="M12 11.25a.75.75 0 100-1.5.75.75 0 000 1.5zM3 5.25V4.5a1.5 1.5 0 011.5-1.5h9a1.5 1.5 0 011.5 1.5v.75"
        stroke={active ? '#707FDD' : '#A6ABC8'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function ProfileIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <circle cx="9" cy="5.25" r="3" stroke={active ? '#707FDD' : '#A6ABC8'} strokeWidth="1.5" />
      <path
        d="M3 15.75v-.75a6 6 0 0112 0v.75"
        stroke={active ? '#707FDD' : '#A6ABC8'}
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    </svg>
  );
}

function InfoIcon({ active }: { active: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
      <rect x="2.25" y="2.25" width="13.5" height="13.5" rx="3" stroke={active ? '#707FDD' : '#A6ABC8'} strokeWidth="1.5" />
      <path d="M9 8.25v4.5M9 5.25v.008" stroke={active ? '#707FDD' : '#A6ABC8'} strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

