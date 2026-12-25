import { GOOGLE_SCRIPT_URL } from './config';

type SheetName = 'rsvp' | 'wishes';

/** Saves one row. Throws unless the script confirms it, so guests never see a false "thank you". */
export async function submitToGoogleSheet(sheet: SheetName, payload: Record<string, string | number>): Promise<void> {
  if (!GOOGLE_SCRIPT_URL) {
    throw new Error('GOOGLE_SCRIPT_URL is not set in src/config.ts');
  }

  // A URLSearchParams body keeps this a "simple" request; Apps Script cannot answer CORS preflights.
  const response = await fetch(GOOGLE_SCRIPT_URL, {
    method: 'POST',
    body: new URLSearchParams({ sheet, payload: JSON.stringify(payload) }),
  });
  const result = await response.json();
  if (!result.ok) {
    throw new Error(result.error || 'Google Sheets rejected the submission');
  }
}
