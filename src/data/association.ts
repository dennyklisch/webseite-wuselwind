// Nur bereits öffentlich auf der Vereinswebsite zugängliche Grundinformationen.
// Rechtliche, finanzielle und personenbezogene Inhalte werden separat freigegeben.
export const association = {
  shortName: 'Wuselwind',
  name: 'Wuselwind – Förderverein der Kita der evangelischen Auferstehungsgemeinde e. V.',
  locality: 'Wiesbaden-Schierstein',
  website: 'https://wuselwind-foerderverein.de',
  contact: 'info@wuselwind-foerderverein.de',
} as const;

// Harter Preview-Guard. Nur nach dokumentierter rechtlicher, inhaltlicher und
// technischer Go-live-Freigabe ändern; robots.txt und _headers gleichzeitig prüfen.
export const releaseApproved = false;
