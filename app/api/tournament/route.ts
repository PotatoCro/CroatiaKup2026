import { NextResponse } from 'next/server';
import { getTournamentData } from '../../lib/googleSheets';

export const revalidate = 30;

export async function GET() {
  const data = await getTournamentData();
  return NextResponse.json(data);
}
