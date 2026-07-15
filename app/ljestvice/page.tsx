import Link from 'next/link';
import { ArrowLeft, Trophy } from 'lucide-react';
import { TournamentShell } from '../components/TournamentShell';
import { getTournamentData } from '../lib/googleSheets';
import { Bracket } from '../components/Bracket';

export const revalidate = 30;

const categories = [
  { id: '1', name: 'Seniori' },
  { id: '2', name: 'Veterani' },
  { id: '3', name: 'Djeca 12/13' },
  { id: '4', name: 'Djeca 14/15' },
];

export default async function StandingsPage() {
  const data = await getTournamentData();
  const teams = data.ekipe.reduce((acc: Record<string, any>, team: any) => {
    acc[team.ID_Ekipe] = team;
    return acc;
  }, {});
  const groups = data.grupe.reduce((acc: Record<string, any>, group: any) => {
    acc[group.ID_Grupe] = group;
    return acc;
  }, {});

  return (
    <TournamentShell>
      <div className="mb-4 flex items-center gap-3">
        <Link href="/" className="rounded-full border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-2 text-[#fbf4f0]">
          <ArrowLeft size={16} />
        </Link>
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#fbf4f0]/70">Ljestvice</p>
          <h1 className="text-xl font-semibold text-[#fbf4f0]">Tablice i završnica</h1>
        </div>
      </div>

      <div className="mb-4 flex gap-2 overflow-x-auto">
        {categories.map((category) => (
          <div key={category.id} className="rounded-full border border-[#fbf4f0]/15 bg-[#2e266b]/80 px-3 py-2 text-sm font-medium text-[#fbf4f0]">
            {category.name}
          </div>
        ))}
      </div>

      <div className="space-y-4">
        {categories.map((category) => {
          const categoryTeams = data.ekipe.filter((team: any) => team.ID_Kategorije === category.id);
          const categoryMatches = data.utakmice.filter((match: any) => match.ID_Kategorije === category.id);
          const groupsForCategory = data.grupe.filter((group: any) => group.ID_Kategorije === category.id);
          return (
            <section key={category.id} className="rounded-[24px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-4 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
              <div className="mb-3 flex items-center gap-2">
                <Trophy size={16} className="text-[#fecc02]" />
                <h2 className="text-base font-semibold text-[#fbf4f0]">{category.name}</h2>
              </div>
              <div className="space-y-3">
                {groupsForCategory.map((group) => {
                  const sortedTeams = [...categoryTeams.filter((team: any) => team.ID_Grupe === group.ID_Grupe)].sort((a: any, b: any) => Number(b.Bodovi) - Number(a.Bodovi) || Number(b.Gol_Razlika) - Number(a.Gol_Razlika) || Number(b.Dali_Golova) - Number(a.Dali_Golova));
                  if (!sortedTeams.length) return null;
                  return (
                    <div key={group.ID_Grupe} className="overflow-hidden rounded-[22px] border border-[#fbf4f0]/15 bg-[#3a3285]/70">
                      <div className="bg-[#2e266b]/90 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#fecc02]">Grupa {group.Naziv_Grupe}</div>
                      <div className="grid grid-cols-[44px_1fr_44px_44px_44px] px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#fbf4f0]/70">
                        <span>Poz.</span>
                        <span>Klub</span>
                        <span>O</span>
                        <span>GR</span>
                        <span>Bod</span>
                      </div>
                      {sortedTeams.map((team: any, index: number) => (
                        <div key={team.ID_Ekipe} className="grid grid-cols-[44px_1fr_44px_44px_44px] border-t border-[#fbf4f0]/10 px-3 py-3 text-sm">
                          <span className="font-semibold text-[#fbf4f0]">{index + 1}</span>
                          <span className="truncate text-[#fbf4f0]">{team.Naziv_Ekipe}</span>
                          <span className="text-[#fbf4f0]/80">{team.Odigrano}</span>
                          <span className="text-[#fbf4f0]/80">{team.Gol_Razlika}</span>
                          <span className="font-semibold text-[#fecc02]">{team.Bodovi}</span>
                        </div>
                      ))}
                    </div>
                  );
                })}
              </div>
              <div className="mt-4">
                <Bracket matches={categoryMatches.filter((match: any) => match.Faza === 'Četvrtfinale' || match.Faza === 'Polufinale' || match.Faza === 'Finale')} teams={teams} categories={data.kategorije.reduce((acc: Record<string, any>, cat: any) => { acc[cat.ID_Kategorije] = cat; return acc; }, {})} groups={groups} />
              </div>
            </section>
          );
        })}
      </div>
    </TournamentShell>
  );
}
