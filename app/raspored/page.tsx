"use client";

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, CalendarRange } from 'lucide-react';
import { TournamentShell } from '../components/TournamentShell';
import { useTournamentData } from '../hooks/useTournamentData';

export default function SchedulePage() {
  const { data, loading } = useTournamentData();
  const [view, setView] = useState<'upcoming' | 'results'>('upcoming');
  const [categoryFilter, setCategoryFilter] = useState<string | 'all'>('all');

  const teamsMap = useMemo(() => {
    if (!data) return {} as Record<string, any>;
    return data.ekipe.reduce((acc: Record<string, any>, t: any) => { acc[t.ID_Ekipe] = t; return acc; }, {} as Record<string, any>);
  }, [data]);

  const playersMap = useMemo(() => {
    if (!data) return {} as Record<string, any>;
    return data.igraci.reduce((acc: Record<string, any>, p: any) => { acc[p.ID_Igraca] = p; return acc; }, {} as Record<string, any>);
  }, [data]);

  const matches = useMemo(() => {
    if (!data) return [];
    const filtered = data.utakmice.filter((match: any) => {
      const byView = view === 'upcoming' ? match.Odigrano_DA_NE === 'NE' : match.Odigrano_DA_NE === 'DA';
      const byCategory = categoryFilter === 'all' ? true : match.ID_Kategorije === categoryFilter;
      return byView && byCategory;
    });
    return [...filtered].sort((a: any, b: any) => {
      const dateA = `${a.Datum}`.split('/').reverse().join('');
      const dateB = `${b.Datum}`.split('/').reverse().join('');
      return view === 'upcoming'
        ? dateA.localeCompare(dateB) || a.Vrijeme.localeCompare(b.Vrijeme)
        : dateB.localeCompare(dateA) || b.Vrijeme.localeCompare(a.Vrijeme);
    });
  }, [data, view, categoryFilter]);

  const grouped = useMemo(() => {
    return matches.reduce((acc: Record<string, any[]>, match: any) => {
      acc[match.Datum] = acc[match.Datum] || [];
      acc[match.Datum].push(match);
      return acc;
    }, {});
  }, [matches]);

  const categories = data?.kategorije ?? [];

  return (
    <TournamentShell>
      <div className="mb-4 flex items-center gap-3">
        <Link href="/" className="rounded-full border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-2 text-[#fbf4f0]">
          <ArrowLeft size={16} />
        </Link>
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#fbf4f0]/70">Raspored</p>
          <h1 className="text-xl font-semibold text-[#fbf4f0]">Susreti i rezultati</h1>
        </div>
      </div>

      <div className="mb-3 flex gap-2 overflow-x-auto">
        <button
          onClick={() => setCategoryFilter('all')}
          className={`rounded-full px-3 py-1.5 text-sm font-medium ${categoryFilter === 'all' ? 'bg-[#fecc02] text-[#3a3285]' : 'bg-[#2e266b]/70 text-[#fbf4f0]/80'}`}>
          Sve kategorije
        </button>
        {categories.map((cat: any) => (
          <button
            key={cat.ID_Kategorije}
            onClick={() => setCategoryFilter(cat.ID_Kategorije)}
            className={`rounded-full px-3 py-1.5 text-sm font-medium ${categoryFilter === cat.ID_Kategorije ? 'bg-[#fecc02] text-[#3a3285]' : 'bg-[#2e266b]/70 text-[#fbf4f0]/80'}`}>
            {cat.Naziv_Kategorije}
          </button>
        ))}
      </div>

      <div className="mb-4 flex rounded-full border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-1">
        {(['upcoming', 'results'] as const).map((option) => (
          <button
            key={option}
            onClick={() => setView(option)}
            className={`flex-1 rounded-full px-3 py-2 text-sm font-medium transition ${view === option ? 'bg-[#fecc02] text-[#3a3285]' : 'text-[#fbf4f0]/80'}`}
          >
            {option === 'upcoming' ? 'Nadolazeći' : 'Rezultati'}
          </button>
        ))}
      </div>

      {loading ? (
        <div className="space-y-3">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="h-24 animate-pulse rounded-[24px] border border-[#fbf4f0]/15 bg-[#2e266b]/70" />
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {Object.entries(grouped).map(([date, dayMatches]) => (
            <section key={date} className="rounded-[24px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-3 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
              <div className="mb-3 flex items-center gap-2">
                <CalendarRange size={16} className="text-[#fecc02]" />
                <h2 className="text-sm font-semibold text-[#fbf4f0]">{date}</h2>
              </div>
              <div className="space-y-2">
                {(dayMatches as any[]).map((match: any) => {
                  const home = teamsMap[match.Ekipa_A]?.Naziv_Ekipe || match.Ekipa_A;
                  const away = teamsMap[match.Ekipa_B]?.Naziv_Ekipe || match.Ekipa_B;
                  const events = (data?.dogadaji || []).filter((e: any) => e.ID_Utakmice === match.ID_Utakmice).sort((a: any, b: any) => Number(a.Minuta) - Number(b.Minuta));
                  return (
                    <div key={match.ID_Utakmice} className="rounded-[22px] border border-[#fbf4f0]/15 bg-[#3a3285]/70 p-3">
                      <div className="mb-2 flex items-start justify-between">
                        <div className="text-[10px] uppercase tracking-[0.3em] text-[#fbf4f0]/70">{match.Faza}</div>
                        <div className="text-[11px] text-[#fbf4f0]/70">{match.Vrijeme}</div>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <div className="min-w-0 flex-1 text-left">
                          <p className="truncate text-sm font-semibold text-[#fbf4f0]">{home}</p>
                        </div>
                        <div className="min-w-[70px] text-center text-lg font-black text-[#fecc02]">{match.Odigrano_DA_NE === 'DA' ? `${match.Golovi_A} : ${match.Golovi_B}` : 'VS'}</div>
                        <div className="min-w-0 flex-1 text-right">
                          <p className="truncate text-sm font-semibold text-[#fbf4f0]">{away}</p>
                        </div>
                      </div>

                      {events.length ? (
                        <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-[#fbf4f0]">
                          <div className="space-y-1 rounded-2xl bg-[#2e266b]/70 p-2">
                            {events.filter((ev: any) => ev.ID_Ekipe === match.Ekipa_A).map((ev: any) => (
                              <div key={ev.ID_Dogadaja} className="flex items-center gap-2">
                                <span>{ev.Vrsta_Dogadaja === 'Gol' ? '⚽' : ev.Vrsta_Dogadaja === 'Autogol' ? '🔴' : ev.Vrsta_Dogadaja === 'Zuti karton' ? '🟨' : ev.Vrsta_Dogadaja === 'Crveni karton' ? '🟥' : '•'}</span>
                                <span className="truncate">{playersMap[ev.ID_Igraca]?.Ime_i_Prezime || 'Igrač'}</span>
                                <span className="ml-auto text-[#fbf4f0]/70">{ev.Minuta}'</span>
                              </div>
                            ))}
                          </div>
                          <div className="space-y-1 rounded-2xl bg-[#2e266b]/70 p-2">
                            {events.filter((ev: any) => ev.ID_Ekipe === match.Ekipa_B).map((ev: any) => (
                              <div key={ev.ID_Dogadaja} className="flex items-center gap-2 justify-end">
                                <span className="mr-auto text-[#fbf4f0]/70">{ev.Minuta}'</span>
                                <span className="truncate">{playersMap[ev.ID_Igraca]?.Ime_i_Prezime || 'Igrač'}</span>
                                <span>{ev.Vrsta_Dogadaja === 'Gol' ? '⚽' : ev.Vrsta_Dogadaja === 'Autogol' ? '🔴' : ev.Vrsta_Dogadaja === 'Zuti karton' ? '🟨' : ev.Vrsta_Dogadaja === 'Crveni karton' ? '🟥' : '•'}</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </TournamentShell>
  );
}
