import { BottomNav } from './BottomNav';

export function TournamentShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(254,204,2,0.18),_transparent_36%),linear-gradient(180deg,_#2e266b_0%,_#3a3285_100%)] pb-24">
      <div className="mx-auto flex min-h-screen w-full max-w-5xl flex-col px-3 py-4 sm:px-6">{children}</div>
      <BottomNav />
    </div>
  );
}
