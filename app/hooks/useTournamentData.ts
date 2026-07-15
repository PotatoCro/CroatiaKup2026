"use client";

import { useEffect, useState } from 'react';

export function useTournamentData() {
  const [data, setData] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      const response = await fetch('/api/tournament');
      const payload = await response.json();
      setData(payload);
      setLoading(false);
    };
    load();
  }, []);

  return { data, loading };
}
