"use client";

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Trophy, CalendarDays, BadgeDollarSign } from 'lucide-react';

const items = [
  { href: '/', label: 'Početna', icon: Home },
  { href: '/ljestvice', label: 'Ljestvice', icon: Trophy },
  { href: '/raspored', label: 'Raspored', icon: CalendarDays },
  { href: '/sponzori', label: 'Sponzori', icon: BadgeDollarSign },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 border-t border-[#fbf4f0]/15 bg-[#2e266b]/95 backdrop-blur">
      <div className="mx-auto flex max-w-5xl items-center justify-around px-2 py-2">
        {items.map(({ href, label, icon: Icon }) => {
          const active = pathname === href;
          return (
            <Link
              key={href}
              href={href}
              className={`flex flex-1 flex-col items-center rounded-2xl px-2 py-2 text-[11px] font-medium transition ${
                active ? 'bg-[#fecc02] text-[#3a3285]' : 'text-[#fbf4f0]/80 hover:text-[#fbf4f0]'
              }`}
            >
              <Icon size={18} />
              <span className="mt-1">{label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
