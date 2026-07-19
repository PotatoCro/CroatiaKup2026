"use client";

import { useMemo, useState } from 'react';
import { Trophy } from 'lucide-react';
import type { TournamentData } from '../lib/googleSheets';
import { Bracket } from './Bracket';

const categories = [
  { id: 'all', name: 'Sve kategorije' },
  { id: '1', name: 'Seniori' },
  { id: '2', name: 'Veterani' },
  { id: '3', name: 'Djeca 12/13' },
  { id: '4', name: 'Djeca 14/15' },
];

export function StandingsDashboard({ data }: { data: TournamentData }) {
  const [selectedCategory, setSelectedCategory] = useState('all');

  const teamsMap = useMemo(() => {
    return (data.ekipe || []).reduce((acc: Record<string, any>, team: any) => {
      acc[team.ID_Ekipe] = team;
      return acc;
    }, {} as Record<string, any>);
  }, [data.ekipe]);

  const groups = useMemo(() => {
    return (data.grupe || []).reduce((acc: Record<string, any>, group: any) => {
      acc[group.ID_Grupe] = group;
      return acc;
    }, {} as Record<string, any>);
  }, [data.grupe]);

  const filteredTeams = useMemo(() => {
    return selectedCategory === 'all'
      ? data.ekipe
      : data.ekipe.filter((team: any) => team.ID_Kategorije === selectedCategory);
  }, [data.ekipe, selectedCategory]);

  const teamsByGroup = useMemo(() => {
    return filteredTeams.reduce((acc: Record<string, any[]>, team: any) => {
      if (!team.ID_Grupe) return acc;
      if (!acc[team.ID_Grupe]) acc[team.ID_Grupe] = [];
      acc[team.ID_Grupe].push(team);
      return acc;
    }, {} as Record<string, any[]>);
  }, [filteredTeams]);

  const categoryMatches = useMemo(() => {
    return selectedCategory === 'all'
      ? data.utakmice
      : data.utakmice.filter((match: any) => match.ID_Kategorije === selectedCategory);
  }, [data.utakmice, selectedCategory]);

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category.id}
            onClick={() => setSelectedCategory(category.id)}
            className={`rounded-full px-3 py-2 text-sm font-semibold ${selectedCategory === category.id ? 'bg-[#fecc02] text-[#3a3285]' : 'bg-[#2e266b]/70 text-[#fbf4f0]/80'}`}
          >
            {category.name}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {Object.keys(teamsByGroup).length ? (
          Object.entries(teamsByGroup).map(([groupId, teams]) => {
            const sortedTeams = [...teams].sort((a: any, b: any) => Number(b.Bodovi) - Number(a.Bodovi) || Number(b.Gol_Razlika) - Number(a.Gol_Razlika) || Number(b.Dali_Golova) - Number(a.Dali_Golova));
            return (
              <section key={groupId} className="rounded-[24px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-4 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
                <div className="mb-3 flex items-center gap-2">
                  <Trophy size={16} className="text-[#fecc02]" />
                  <h2 className="text-base font-semibold text-[#fbf4f0]">Grupa {groups[groupId]?.Naziv_Grupe || groupId}</h2>
                </div>
                <div className="space-y-3">
                  <div className="grid grid-cols-[44px_1fr_44px_44px_44px] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#fbf4f0]/70">
                    <span>Poz.</span>
                    <span>Klub</span>
                    <span>O</span>
                    <span>GR</span>
                    <span>Bod</span>
                  </div>
                  {sortedTeams.map((team: any, index: number) => (
                    <div key={team.ID_Ekipe} className="grid grid-cols-[44px_1fr_44px_44px_44px] border-t border-[#fbf4f0]/10 px-3 py-3 text-sm text-[#fbf4f0]">
                      <span className="font-semibold">{index + 1}</span>
                      <span className="truncate">{team.Naziv_Ekipe}</span>
                      <span>{team.Odigrano}</span>
                      <span>{team.Gol_Razlika}</span>
                      <span className="font-semibold text-[#fecc02]">{team.Bodovi}</span>
                    </div>
                  ))}
                </div>
              </section>
            );
          })
        ) : (
          <div className="rounded-[24px] border border-[#fbf4f0]/15 bg-[#3a3285]/70 p-4 text-sm text-[#fbf4f0]/70">Nema tablica za odabranu kategoriju.</div>
        )}
      </div>

      <div className="mt-4">
        <Bracket
          matches={categoryMatches.filter((match: any) => ['Četvrtfinale', 'Polufinale', 'Finale'].includes(match.Faza))}
          teams={teamsMap}
          categories={data.kategorije.reduce((acc: Record<string, any>, cat: any) => { acc[cat.ID_Kategorije] = cat; return acc; }, {})}
          groups={groups}
        />
      </div>
    </div>
  );
}
