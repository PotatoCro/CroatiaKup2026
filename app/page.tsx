import { CalendarDays, Club, Sparkles, Trophy, Users } from 'lucide-react';
import { TournamentShell } from './components/TournamentShell';
import { getTournamentData } from './lib/googleSheets';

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
  const today = getTodayString();
  const yesterday = getYesterdayString();
  const categories = data.kategorije.reduce((acc: Record<string, any>, category: any) => {
    acc[category.ID_Kategorije] = category;
    return acc;
  }, {});
  const groups = data.grupe.reduce((acc: Record<string, any>, group: any) => {
    acc[group.ID_Grupe] = group;
    return acc;
  }, {});
  const teams = data.ekipe.reduce((acc: Record<string, any>, team: any) => {
    acc[team.ID_Ekipe] = team;
    return acc;
  }, {});

  const liveMatches = data.utakmice.filter((match: any) => match.Status_Uzivo === 'DA' || match.Status_Uzivo === 'PAUZA');
  const todaysMatches = data.utakmice.filter((match: any) => match.Datum === today && match.Status_Uzivo !== 'DA' && match.Status_Uzivo !== 'PAUZA' && match.Odigrano_DA_NE === 'NE');
  const yesterdayResults = data.utakmice.filter((match: any) => match.Datum === yesterday && match.Odigrano_DA_NE === 'DA' && match.ID_Kategorije === '1');
  const topScorers = data.igraci.filter((player: any) => Number(player.Ukupno_Golova) > 0 && player.ID_Ekipe).sort((a: any, b: any) => Number(b.Ukupno_Golova) - Number(a.Ukupno_Golova)).slice(0, 8);

  const liveEvents = data.dogadaji || [];

  return (
    <TournamentShell>
      <header className="mb-4 rounded-[28px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-4 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-[#fecc02]/40 bg-[#fecc02]/15 p-2 text-[#fecc02]">
            <Club size={20} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="inline-flex items-center rounded-full border border-[#fecc02]/35 bg-[#fecc02]/10 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#fecc02]">30 godina turnira</div>
            <h1 className="mt-1 text-xl font-semibold text-[#fbf4f0]">Croatia Kup 2026</h1>
          </div>
          <div className="rounded-full border border-[#fecc02]/35 bg-[#fecc02]/10 p-2 text-[#fecc02]">
            <Sparkles size={18} />
          </div>
        </div>
      </header>

      <section className="mb-4 rounded-[28px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-4 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
        <div className="mb-3 flex items-center gap-2">
          <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-red-500" />
          <h2 className="text-base font-semibold text-[#fbf4f0]">Rezultati uživo</h2>
        </div>
        <div className="space-y-2">
          {liveMatches.length ? liveMatches.map((match: any) => {
            const events = (liveEvents as any[]).filter((event: any) => event.ID_Utakmice === match.ID_Utakmice).sort((a: any, b: any) => Number(a.Minuta) - Number(b.Minuta)).slice(0, 4);
            return (
              <div key={match.ID_Utakmice} className="rounded-[24px] border border-[#fbf4f0]/15 bg-[#3a3285]/75 p-3">
                <div className="mb-2 flex items-center justify-between">
                  <div className="text-[10px] uppercase tracking-[0.3em] text-[#fbf4f0]/70">{getMatchLabel(match, categories, groups)}</div>
                  <div className="rounded-full bg-[#fecc02] px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.25em] text-[#3a3285]">{match.Status_Uzivo === 'PAUZA' ? 'PAUZA' : 'UŽIVO'}</div>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0 flex-1 text-left">
                    <p className="truncate text-sm font-semibold text-[#fbf4f0]">{teams[match.Ekipa_A]?.Naziv_Ekipe}</p>
                  </div>
                  <div className="min-w-[74px] text-center">
                    <p className="text-lg font-black text-[#fecc02]">{match.Golovi_A ?? 0} : {match.Golovi_B ?? 0}</p>
                    <p className="text-[11px] text-[#fbf4f0]/70">{match.Trenutna_Minuta}'</p>
                  </div>
                  <div className="min-w-0 flex-1 text-right">
                    <p className="truncate text-sm font-semibold text-[#fbf4f0]">{teams[match.Ekipa_B]?.Naziv_Ekipe}</p>
                  </div>
                </div>
                <div className="mt-3 grid grid-cols-2 gap-2 text-[11px] text-[#fbf4f0]">
                  <div className="space-y-1 rounded-2xl bg-[#2e266b]/70 p-2">
                    {events.filter((event: any) => event.ID_Ekipe === match.Ekipa_A).map((event: any) => (
                      <div key={event.ID_Dogadaja} className="flex items-center gap-2">
                        <span>{getEventIcon(event.Vrsta_Dogadaja)}</span>
                        <span>{event.Minuta}'</span>
                        <span className="truncate">{data.igraci.find((player: any) => player.ID_Igraca === event.ID_Igraca)?.Ime_i_Prezime || 'N/A'}</span>
                      </div>
                    ))}
                  </div>
                  <div className="space-y-1 rounded-2xl bg-[#2e266b]/70 p-2">
                    {events.filter((event: any) => event.ID_Ekipe === match.Ekipa_B).map((event: any) => (
                      <div key={event.ID_Dogadaja} className="flex items-center gap-2">
                        <span>{getEventIcon(event.Vrsta_Dogadaja)}</span>
                        <span>{event.Minuta}'</span>
                        <span className="truncate">{data.igraci.find((player: any) => player.ID_Igraca === event.ID_Igraca)?.Ime_i_Prezime || 'N/A'}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          }) : <p className="rounded-2xl border border-dashed border-[#fbf4f0]/20 p-3 text-sm text-[#fbf4f0]/70">Nema utakmica uživo.</p>}
        </div>
      </section>

      <section className="mb-4 rounded-[28px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-4 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
        <div className="mb-3 flex items-center gap-2">
          <CalendarDays size={16} className="text-[#fecc02]" />
          <h2 className="text-base font-semibold text-[#fbf4f0]">Današnji susreti</h2>
        </div>
        <div className="space-y-2">
          {todaysMatches.length ? todaysMatches.map((match: any) => (
            <div key={match.ID_Utakmice} className="rounded-[22px] border border-[#fbf4f0]/15 bg-[#3a3285]/70 p-3">
              <div className="mb-2 text-[10px] uppercase tracking-[0.3em] text-[#fbf4f0]/70">{getMatchLabel(match, categories, groups)}</div>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1 text-left">
                  <p className="truncate text-sm font-semibold text-[#fbf4f0]">{teams[match.Ekipa_A]?.Naziv_Ekipe}</p>
                </div>
                <div className="min-w-[64px] text-center text-lg font-black text-[#fecc02]">VS</div>
                <div className="min-w-0 flex-1 text-right">
                  <p className="truncate text-sm font-semibold text-[#fbf4f0]">{teams[match.Ekipa_B]?.Naziv_Ekipe}</p>
                </div>
              </div>
            </div>
          )) : <p className="rounded-2xl border border-dashed border-[#fbf4f0]/20 p-3 text-sm text-[#fbf4f0]/70">Nema susreta za danas.</p>}
        </div>
      </section>

      <section className="mb-4 rounded-[28px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-4 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
        <div className="mb-3 flex items-center gap-2">
          <Trophy size={16} className="text-[#fecc02]" />
          <h2 className="text-base font-semibold text-[#fbf4f0]">Zadnji rezultati</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categoryOptions.map((category) => (
            <div key={category.id} className="rounded-full border border-[#fbf4f0]/15 bg-[#3a3285]/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#fbf4f0]">{category.label}</div>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {yesterdayResults.map((match: any) => (
            <div key={match.ID_Utakmice} className="rounded-[22px] border border-[#fbf4f0]/15 bg-[#3a3285]/70 p-3">
              <div className="mb-2 text-[10px] uppercase tracking-[0.3em] text-[#fbf4f0]/70">{getMatchLabel(match, categories, groups)}</div>
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0 flex-1 text-left">
                  <p className="truncate text-sm font-semibold text-[#fbf4f0]">{teams[match.Ekipa_A]?.Naziv_Ekipe}</p>
                </div>
                <div className="min-w-[70px] text-center text-lg font-black text-[#fecc02]">{match.Golovi_A} : {match.Golovi_B}</div>
                <div className="min-w-0 flex-1 text-right">
                  <p className="truncate text-sm font-semibold text-[#fbf4f0]">{teams[match.Ekipa_B]?.Naziv_Ekipe}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="rounded-[28px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-4 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
        <div className="mb-3 flex items-center gap-2">
          <Users size={16} className="text-[#fecc02]" />
          <h2 className="text-base font-semibold text-[#fbf4f0]">Top strijelci</h2>
        </div>
        <div className="flex gap-2 overflow-x-auto pb-1">
          {categoryOptions.map((category) => (
            <div key={category.id} className="rounded-full border border-[#fbf4f0]/15 bg-[#3a3285]/70 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.24em] text-[#fbf4f0]">{category.label}</div>
          ))}
        </div>
        <div className="mt-3 space-y-2">
          {topScorers.map((player: any) => (
            <div key={player.ID_Igraca} className="flex items-center justify-between rounded-[22px] border border-[#fbf4f0]/15 bg-[#3a3285]/70 px-3 py-2.5">
              <div>
                <p className="text-sm font-semibold text-[#fbf4f0]">{player.Ime_i_Prezime}</p>
                <p className="text-xs text-[#fbf4f0]/70">{teams[player.ID_Ekipe]?.Naziv_Ekipe}</p>
              </div>
              <div className="rounded-full bg-[#fecc02]/15 px-3 py-1 text-sm font-semibold text-[#fecc02]">{player.Ukupno_Golova}</div>
            </div>
          ))}
        </div>
      </section>
    </TournamentShell>
  );
}
