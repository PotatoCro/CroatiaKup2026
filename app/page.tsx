import { TournamentShell } from './components/TournamentShell';
import { getTournamentData } from './lib/googleSheets';
import { HomeDashboard } from './components/HomeDashboard';

export const revalidate = 30;

const categoryOptions = [
  { id: '1', label: 'Seniori', key: 'KAT-1' },
  { id: '2', label: 'Veterani', key: 'KAT-2' },
  { id: '3', label: 'Djeca 12/13', key: 'KAT-3' },
  { id: '4', label: 'Djeca 14/15', key: 'KAT-4' },
];

function getTodayString() {
  const today = new Date();
  const dd = String(today.getDate()).padStart(2, '0');
  const mm = String(today.getMonth() + 1).padStart(2, '0');
  const yyyy = today.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function getYesterdayString() {
  const date = new Date();
  date.setDate(date.getDate() - 1);
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}/${mm}/${yyyy}`;
}

function getMatchLabel(match: any, categories: Record<string, any>, groups: Record<string, any>) {
  const category = categories[match.ID_Kategorije]?.Naziv_Kategorije || 'Kategorija';
  const group = groups[match.ID_Grupe]?.Naziv_Grupe;
  return group ? `${category}, Grupa: ${group}` : `${category}, ${match.Faza}`;
}

function getEventIcon(type: string) {
  if (type === 'Gol') return '⚽';
  if (type === 'Autogol') return '🔴';
  if (type === 'Zuti karton') return '🟨';
  if (type === 'Crveni karton') return '🟥';
  return '•';
}

export default async function HomePage() {
  const data = await getTournamentData();

  return (
    <TournamentShell>
      <HomeDashboard data={data} />
    </TournamentShell>
  );
}
