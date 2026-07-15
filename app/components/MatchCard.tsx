import { Trophy } from 'lucide-react';

const eventIcons: Record<string, string> = {
  Gol: '⚽',
  'Autogol': '🔴',
  'Zuti karton': '🟨',
  'Crveni karton': '🟥',
};

function getMatchMeta(match: any, categories: Record<string, any>, groups: Record<string, any>) {
  const category = categories[match.ID_Kategorije]?.Naziv_Kategorije || 'Kategorija';
  const group = groups[match.ID_Grupe]?.Naziv_Grupe;
  const phase = match.Faza || 'N/A';
  const parts = [category, group ? `Grupa: ${group}` : phase];
  return parts.filter(Boolean).join(', ');
}

function getStatusLabel(match: any) {
  if (match.Status_Uzivo === 'DA') return 'UŽIVO';
  if (match.Status_Uzivo === 'PAUZA') return 'PAUZA';
  return 'PLAN';
}

function getScoreText(match: any) {
  const hasScore = match.Golovi_A !== '' && match.Golovi_B !== '';
  if (!hasScore) return 'VS';

  if (match.Golovi_A === match.Golovi_B && match.Penali_A && match.Penali_B) {
    return `${match.Golovi_A} : ${match.Golovi_B}`;
  }

  return `${match.Golovi_A} : ${match.Golovi_B}`;
}

export function MatchCard({
  match,
  teams,
  categories,
  groups,
  compact = false,
}: {
  match: any;
  teams: Record<string, any>;
  categories: Record<string, any>;
  groups: Record<string, any>;
  compact?: boolean;
}) {
  const homeTeam = teams[match.Ekipa_A];
  const awayTeam = teams[match.Ekipa_B];
  const isLive = match.Status_Uzivo === 'DA' || match.Status_Uzivo === 'PAUZA';
  const isPlayed = match.Odigrano_DA_NE === 'DA';
  const hasWinner = isPlayed && match.Golovi_A !== '' && match.Golovi_B !== '';
  const winner = hasWinner
    ? Number(match.Golovi_A) > Number(match.Golovi_B)
      ? homeTeam?.Naziv_Ekipe
      : Number(match.Golovi_A) < Number(match.Golovi_B)
        ? awayTeam?.Naziv_Ekipe
        : ''
    : '';

  return (
    <div className={`rounded-[24px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-3 shadow-[0_20px_40px_rgba(4,10,35,0.28)] ${compact ? 'p-2.5' : ''}`}>
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-[10px] uppercase tracking-[0.3em] text-[#fbf4f0]/70">
            {getMatchMeta(match, categories, groups)}
          </p>
          <p className="mt-1 text-[11px] uppercase tracking-[0.24em] text-[#fecc02]">{match.Faza}</p>
        </div>
        <div className="flex items-center gap-2">
          {isLive ? (
            <span className="inline-flex items-center gap-1 rounded-full bg-[#fecc02] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.24em] text-[#3a3285]">
              <span className="h-2 w-2 animate-pulse rounded-full bg-red-600" />
              {getStatusLabel(match)}
            </span>
          ) : null}
          {isLive && match.Trenutna_Minuta ? (
            <span className="rounded-full border border-[#fbf4f0]/20 px-2.5 py-1 text-[10px] font-semibold text-[#fbf4f0]">{match.Trenutna_Minuta}'</span>
          ) : null}
        </div>
      </div>

      <div className="flex items-center justify-between gap-2">
        <div className="min-w-0 flex-1 text-left">
          <p className="truncate text-sm font-semibold text-[#fbf4f0]">{homeTeam?.Naziv_Ekipe}</p>
          {isPlayed && winner === homeTeam?.Naziv_Ekipe ? <p className="mt-1 text-[11px] text-[#fecc02]">🏆</p> : null}
        </div>
        <div className="min-w-[86px] text-center">
          <div className="text-lg font-black text-[#fecc02]">{getScoreText(match)}</div>
          {!isPlayed && match.Vrijeme ? <div className="text-[11px] text-[#fbf4f0]/70">{match.Vrijeme}</div> : null}
          {isPlayed && match.Golovi_A !== '' && match.Golovi_B !== '' && match.Golovi_A === match.Golovi_B && match.Penali_A && match.Penali_B ? (
            <div className="mt-1 text-[10px] text-[#fecc02]">pen. {match.Penali_A} : {match.Penali_B}</div>
          ) : null}
        </div>
        <div className="min-w-0 flex-1 text-right">
          <p className="truncate text-sm font-semibold text-[#fbf4f0]">{awayTeam?.Naziv_Ekipe}</p>
          {isPlayed && winner === awayTeam?.Naziv_Ekipe ? <p className="mt-1 text-[11px] text-[#fecc02]">🏆</p> : null}
        </div>
      </div>

      {isLive && match.ID_Utakmice ? (
        <div className="mt-3 rounded-2xl border border-[#fbf4f0]/10 bg-[#3a3285]/70 p-2">
          <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#fecc02]">Timeline</p>
          <div className="grid grid-cols-2 gap-2 text-[11px] text-[#fbf4f0]">
            <div className="space-y-1" />
            <div className="space-y-1" />
          </div>
        </div>
      ) : null}
    </div>
  );
}
