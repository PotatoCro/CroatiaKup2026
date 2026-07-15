import { cache } from 'react';

const SHEET_ID = process.env.GOOGLE_SHEETS_ID || '14CroLjYhzKjvKcEuFqVFr6lk3zoTOsPiNRzoRFDStPM';
const API_KEY = process.env.GOOGLE_API_KEY || 'AIzaSyDK-b2XeZazVNYvLl5s0q16VKYaOh11T2M';

const SHEET_NAMES = {
  kategorije: 'Kategorije',
  grupe: 'Grupe',
  ekipe: 'Ekipe',
  igraci: 'Igraci',
  utakmice: 'Utakmice',
  sponzori: 'Sponzori',
  dogadaji: 'Dogadaji',
};

const fallbackData = {
  kategorije: [
    { ID_Kategorije: '1', Naziv_Kategorije: 'Seniori' },
    { ID_Kategorije: '2', Naziv_Kategorije: 'Veterani' },
    { ID_Kategorije: '3', Naziv_Kategorije: 'Djeca 12/13' },
    { ID_Kategorije: '4', Naziv_Kategorije: 'Djeca 14/15' },
  ],
  grupe: [
    { ID_Grupe: 'A1', ID_Kategorije: '1', Naziv_Grupe: 'A' },
    { ID_Grupe: 'B1', ID_Kategorije: '1', Naziv_Grupe: 'B' },
    { ID_Grupe: 'A2', ID_Kategorije: '2', Naziv_Grupe: 'A' },
    { ID_Grupe: 'B2', ID_Kategorije: '2', Naziv_Grupe: 'B' },
    { ID_Grupe: 'A3', ID_Kategorije: '3', Naziv_Grupe: 'A' },
    { ID_Grupe: 'B3', ID_Kategorije: '3', Naziv_Grupe: 'B' },
    { ID_Grupe: 'A4', ID_Kategorije: '4', Naziv_Grupe: 'A' },
    { ID_Grupe: 'B4', ID_Kategorije: '4', Naziv_Grupe: 'B' },
  ],
  ekipe: [
    { ID_Ekipe: 'E1', Naziv_Ekipe: 'Dinamo', ID_Kategorije: '1', ID_Grupe: 'A1', Odigrano: '4', Pobjede: '3', Nerijeseno: '0', Porazi: '1', Dali_Golova: '12', Primili_Golova: '5', Gol_Razlika: '7', Bodovi: '9' },
    { ID_Ekipe: 'E2', Naziv_Ekipe: 'Hajduk', ID_Kategorije: '1', ID_Grupe: 'A1', Odigrano: '4', Pobjede: '2', Nerijeseno: '1', Porazi: '1', Dali_Golova: '9', Primili_Golova: '7', Gol_Razlika: '2', Bodovi: '7' },
    { ID_Ekipe: 'E3', Naziv_Ekipe: 'Rijeka', ID_Kategorije: '1', ID_Grupe: 'B1', Odigrano: '4', Pobjede: '2', Nerijeseno: '0', Porazi: '2', Dali_Golova: '8', Primili_Golova: '10', Gol_Razlika: '-2', Bodovi: '6' },
    { ID_Ekipe: 'E4', Naziv_Ekipe: 'Osijek', ID_Kategorije: '1', ID_Grupe: 'B1', Odigrano: '4', Pobjede: '1', Nerijeseno: '1', Porazi: '2', Dali_Golova: '7', Primili_Golova: '14', Gol_Razlika: '-7', Bodovi: '4' },
    { ID_Ekipe: 'E5', Naziv_Ekipe: 'Veterani FC', ID_Kategorije: '2', ID_Grupe: 'A2', Odigrano: '3', Pobjede: '2', Nerijeseno: '1', Porazi: '0', Dali_Golova: '10', Primili_Golova: '6', Gol_Razlika: '4', Bodovi: '7' },
    { ID_Ekipe: 'E6', Naziv_Ekipe: 'Old Boys', ID_Kategorije: '2', ID_Grupe: 'A2', Odigrano: '3', Pobjede: '1', Nerijeseno: '1', Porazi: '1', Dali_Golova: '8', Primili_Golova: '7', Gol_Razlika: '1', Bodovi: '4' },
    { ID_Ekipe: 'E7', Naziv_Ekipe: 'Juniori A', ID_Kategorije: '3', ID_Grupe: 'A3', Odigrano: '3', Pobjede: '2', Nerijeseno: '0', Porazi: '1', Dali_Golova: '9', Primili_Golova: '5', Gol_Razlika: '4', Bodovi: '6' },
    { ID_Ekipe: 'E8', Naziv_Ekipe: 'Juniori B', ID_Kategorije: '3', ID_Grupe: 'B3', Odigrano: '3', Pobjede: '1', Nerijeseno: '1', Porazi: '1', Dali_Golova: '6', Primili_Golova: '6', Gol_Razlika: '0', Bodovi: '4' },
    { ID_Ekipe: 'E9', Naziv_Ekipe: 'Kadeti A', ID_Kategorije: '4', ID_Grupe: 'A4', Odigrano: '3', Pobjede: '2', Nerijeseno: '1', Porazi: '0', Dali_Golova: '7', Primili_Golova: '3', Gol_Razlika: '4', Bodovi: '7' },
    { ID_Ekipe: 'E10', Naziv_Ekipe: 'Kadeti B', ID_Kategorije: '4', ID_Grupe: 'B4', Odigrano: '3', Pobjede: '1', Nerijeseno: '0', Porazi: '2', Dali_Golova: '4', Primili_Golova: '6', Gol_Razlika: '-2', Bodovi: '3' },
  ],
  igraci: [
    { ID_Igraca: 'P1', Ime_i_Prezime: 'Luka Perić', ID_Ekipe: 'E1', Ukupno_Golova: '6', Zuti_Kartoni: '1', Crveni_Kartoni: '0' },
    { ID_Igraca: 'P2', Ime_i_Prezime: 'Ivan Kovač', ID_Ekipe: 'E1', Ukupno_Golova: '4', Zuti_Kartoni: '0', Crveni_Kartoni: '0' },
    { ID_Igraca: 'P3', Ime_i_Prezime: 'Marko Vuk', ID_Ekipe: 'E2', Ukupno_Golova: '3', Zuti_Kartoni: '2', Crveni_Kartoni: '0' },
    { ID_Igraca: 'P4', Ime_i_Prezime: 'Dario Novak', ID_Ekipe: 'E5', Ukupno_Golova: '5', Zuti_Kartoni: '1', Crveni_Kartoni: '0' },
    { ID_Igraca: 'P5', Ime_i_Prezime: 'Tomislav Babić', ID_Ekipe: 'E7', Ukupno_Golova: '4', Zuti_Kartoni: '0', Crveni_Kartoni: '0' },
    { ID_Igraca: 'P6', Ime_i_Prezime: 'Matej Lovrić', ID_Ekipe: 'E9', Ukupno_Golova: '3', Zuti_Kartoni: '1', Crveni_Kartoni: '0' },
  ],
  utakmice: [
    { ID_Utakmice: 'M1', Faza: 'Grupna faza', Datum: '14/07/2026', Vrijeme: '19:00', ID_Kategorije: '1', ID_Grupe: 'A1', Ekipa_A: 'E1', Ekipa_B: 'E2', Golovi_A: '', Golovi_B: '', Penali_A: '', Penali_B: '', Odigrano_DA_NE: 'NE' },
    { ID_Utakmice: 'M2', Faza: 'Grupna faza', Datum: '14/07/2026', Vrijeme: '20:30', ID_Kategorije: '2', ID_Grupe: 'A2', Ekipa_A: 'E5', Ekipa_B: 'E6', Golovi_A: '2', Golovi_B: '1', Penali_A: '', Penali_B: '', Odigrano_DA_NE: 'DA' },
    { ID_Utakmice: 'M3', Faza: 'Četvrtfinale', Datum: '15/07/2026', Vrijeme: '18:00', ID_Kategorije: '3', ID_Grupe: '', Ekipa_A: 'E7', Ekipa_B: 'E8', Golovi_A: '1', Golovi_B: '1', Penali_A: '3', Penali_B: '4', Odigrano_DA_NE: 'DA' },
    { ID_Utakmice: 'M4', Faza: 'Polufinale', Datum: '16/07/2026', Vrijeme: '19:30', ID_Kategorije: '4', ID_Grupe: '', Ekipa_A: 'E9', Ekipa_B: 'E10', Golovi_A: '', Golovi_B: '', Penali_A: '', Penali_B: '', Odigrano_DA_NE: 'NE' },
    { ID_Utakmice: 'M5', Faza: 'Grupna faza', Datum: '13/07/2026', Vrijeme: '17:30', ID_Kategorije: '1', ID_Grupe: 'B1', Ekipa_A: 'E3', Ekipa_B: 'E4', Golovi_A: '3', Golovi_B: '2', Penali_A: '', Penali_B: '', Odigrano_DA_NE: 'DA' },
  ],
  sponzori: [
    { ID_Sponzora: 'S1', Naziv: 'Sport Vision', Slika: 'https://placehold.co/200x100/111827/22c55e?text=Sport+Vision', Redoslijed: '1' },
    { ID_Sponzora: 'S2', Naziv: 'Nova Energija', Slika: 'https://placehold.co/200x100/111827/38bdf8?text=Nova+Energija', Redoslijed: '2' },
    { ID_Sponzora: 'S3', Naziv: 'Arena 92', Slika: 'https://placehold.co/200x100/111827/f59e0b?text=Arena+92', Redoslijed: '3' },
  ],
  dogadaji: [
    { ID_Dogadaja: 'D1', ID_Utakmice: 'M2', ID_Ekipe: 'E5', ID_Igraca: 'P4', Minuta: '24', Vrsta_Dogadaja: 'Gol' },
    { ID_Dogadaja: 'D2', ID_Utakmice: 'M2', ID_Ekipe: 'E6', ID_Igraca: 'P3', Minuta: '40', Vrsta_Dogadaja: 'Zuti karton' },
  ],
};

const fetchSheet = async (sheet: keyof typeof SHEET_NAMES) => {
  if (!SHEET_ID || !API_KEY) return null;

  const range = `${SHEET_NAMES[sheet]}!A:Z`;
  const url = `https://sheets.googleapis.com/v4/spreadsheets/${SHEET_ID}/values/${encodeURIComponent(range)}?key=${API_KEY}`;

  try {
    const response = await fetch(url, { next: { revalidate: 30 } });
    if (!response.ok) throw new Error(`Failed to load ${sheet}`);

    const payload = await response.json() as { values?: string[][] };
    return payload.values ?? [];
  } catch {
    return null;
  }
};

export const getTournamentData = cache(async () => {
  const [kategorijeRows, grupeRows, ekipeRows, igraciRows, utakmiceRows, sponzoriRows, dogadajiRows] = await Promise.all([
    fetchSheet('kategorije'),
    fetchSheet('grupe'),
    fetchSheet('ekipe'),
    fetchSheet('igraci'),
    fetchSheet('utakmice'),
    fetchSheet('sponzori'),
    fetchSheet('dogadaji'),
  ]);

  if (!kategorijeRows || !grupeRows || !ekipeRows || !igraciRows || !utakmiceRows || !sponzoriRows) {
    return fallbackData;
  }

  const [kategorijeHeaders, ...kategorijeData] = kategorijeRows;
  const [grupeHeaders, ...grupeData] = grupeRows;
  const [ekipeHeaders, ...ekipeData] = ekipeRows;
  const [igraciHeaders, ...igraciData] = igraciRows;
  const [utakmiceHeaders, ...utakmiceData] = utakmiceRows;
  const [sponzoriHeaders, ...sponzoriData] = sponzoriRows;
  const [dogadajiHeaders, ...dogadajiData] = dogadajiRows ?? [];

  const parseRows = (headers: string[], rows: string[][]) =>
    rows.map((row) => Object.fromEntries(headers.map((header, index) => [header, row[index] ?? ''])));

  const kategorije = parseRows(kategorijeHeaders, kategorijeData);
  const grupe = parseRows(grupeHeaders, grupeData);
  const ekipe = parseRows(ekipeHeaders, ekipeData);
  const igraci = parseRows(igraciHeaders, igraciData);
  const utakmice = parseRows(utakmiceHeaders, utakmiceData);
  const sponzori = parseRows(sponzoriHeaders, sponzoriData);
  const dogadaji = dogadajiHeaders ? parseRows(dogadajiHeaders, dogadajiData) : [];

  return { kategorije, grupe, ekipe, igraci, utakmice, sponzori, dogadaji };
});

export type TournamentData = Awaited<ReturnType<typeof getTournamentData>>;
