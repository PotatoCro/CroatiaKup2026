import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, BadgeDollarSign } from 'lucide-react';
import { TournamentShell } from '../components/TournamentShell';
import { getTournamentData } from '../lib/googleSheets';

export const revalidate = 30;

export default async function SponsorsPage() {
  const data = await getTournamentData();
  const sponsors = [...data.sponzori].sort((a: any, b: any) => Number(a.Redoslijed) - Number(b.Redoslijed));

  return (
    <TournamentShell>
      <div className="mb-4 flex items-center gap-3">
        <Link href="/" className="rounded-full border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-2 text-[#fbf4f0]">
          <ArrowLeft size={16} />
        </Link>
        <div>
          <p className="text-[10px] uppercase tracking-[0.3em] text-[#fbf4f0]/70">Sponzori</p>
          <h1 className="text-xl font-semibold text-[#fbf4f0]">Pokrovitelji turnira</h1>
        </div>
      </div>

      <section className="rounded-[28px] border border-[#fbf4f0]/15 bg-[#2e266b]/80 p-4 shadow-[0_20px_40px_rgba(4,10,35,0.28)]">
        <div className="mb-4 flex items-center gap-2">
          <BadgeDollarSign size={16} className="text-[#fecc02]" />
          <h2 className="text-base font-semibold text-[#fbf4f0]">Sponzori</h2>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
          {sponsors.map((sponsor: any) => (
            <div key={sponsor.ID_Sponzora} className="rounded-[20px] border border-[#fbf4f0]/15 bg-[#3a3285]/70 p-3">
              {sponsor.Slika ? (
                <div className="relative mb-2 h-20 w-full overflow-hidden rounded-xl bg-[#2e266b]/80">
                  <Image src={sponsor.Slika} alt={sponsor.Naziv} fill className="object-contain p-2" />
                </div>
              ) : null}
              <p className="text-center text-sm font-semibold text-[#fbf4f0]">{sponsor.Naziv}</p>
            </div>
          ))}
        </div>
      </section>
    </TournamentShell>
  );
}
