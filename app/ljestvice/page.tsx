import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { TournamentShell } from '../components/TournamentShell';
import { getTournamentData } from '../lib/googleSheets';
import { StandingsDashboard } from '../components/StandingsDashboard';

export const revalidate = 30;

const categories = [
  { id: '1', name: 'Seniori' },
  { id: '2', name: 'Veterani' },
  { id: '3', name: 'Djeca 12/13' },
  { id: '4', name: 'Djeca 14/15' },
];

export default async function StandingsPage() {
  const data = await getTournamentData();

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
      <StandingsDashboard data={data} />
    </TournamentShell>
  );
}
