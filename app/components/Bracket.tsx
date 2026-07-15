export function Bracket({ matches, teams, categories, groups }: { matches: any[]; teams: Record<string, any>; categories: Record<string, any>; groups: Record<string, any> }) {
  const quarterfinals = matches.filter((match: any) => match.Faza === 'Četvrtfinale');
  const semifinals = matches.filter((match: any) => match.Faza === 'Polufinale');
  const finals = matches.filter((match: any) => match.Faza === 'Finale');

  const rounds = [
    { label: 'Četvrtfinale', matches: quarterfinals },
    { label: 'Polufinale', matches: semifinals },
    { label: 'Finale', matches: finals },
  ];

  return (
    <div className="space-y-3">
      {rounds.map((round) => {
        if (!round.matches.length) return null;
        return (
          <div key={round.label} className="rounded-[24px] border border-[#fbf4f0]/15 bg-[#2e266b]/70 p-3">
            <p className="mb-2 text-[10px] font-semibold uppercase tracking-[0.3em] text-[#fecc02]">{round.label}</p>
            <div className="space-y-2">
              {round.matches.map((match: any) => {
                const home = teams[match.Ekipa_A]?.Naziv_Ekipe || match.Ekipa_A;
                const away = teams[match.Ekipa_B]?.Naziv_Ekipe || match.Ekipa_B;
                const winner = Number(match.Golovi_A) > Number(match.Golovi_B) ? home : Number(match.Golovi_A) < Number(match.Golovi_B) ? away : '';
                return (
                  <div key={match.ID_Utakmice} className="rounded-2xl border border-[#fbf4f0]/10 bg-[#3a3285]/70 p-2.5 text-sm">
                    <div className="mb-1 text-[10px] uppercase tracking-[0.2em] text-[#fbf4f0]/65">{categories[match.ID_Kategorije]?.Naziv_Kategorije || ''}</div>
                    <div className="flex items-center justify-between gap-2">
                      <span className={`truncate ${winner === home ? 'font-semibold text-[#fecc02]' : 'text-[#fbf4f0]'}`}>{home}</span>
                      <span className="text-[#fecc02]">{match.Golovi_A ?? '-'} : {match.Golovi_B ?? '-'}</span>
                      <span className={`truncate ${winner === away ? 'font-semibold text-[#fecc02]' : 'text-[#fbf4f0]'}`}>{away}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        );
      })}
    </div>
  );
}
