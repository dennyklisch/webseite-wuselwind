// Nur freigegebene Vereinsinformationen; Go-live separat freigeben.
export const association = {
  shortName: 'Wuselwind',
  name: 'Wuselwind – Förderverein der Kita der evangelischen Auferstehungsgemeinde e. V.',
  locality: 'Wiesbaden-Schierstein',
  website: 'https://wuselwind-foerderverein.de',
  contact: 'info@wuselwind-foerderverein.de',
  board: [
    { name: 'Denny Klisch', role: 'Vorstandsvorsitzender', email: 'denny.klisch@wuselwind-foerderverein.de' },
    { name: 'Nina Herwig', role: 'Vorstand · Stellvertretung', email: 'nina.herwig@wuselwind-foerderverein.de' },
  ],
  register: 'VR 7662',
  boardElectionDate: '7. Dezember 2026',
} as const;

// Die Inhalte der Vorschau sind freigegeben, die endgültige Website (Recht,
// Domain, Prüfung) noch nicht. Noindex ist ausdrücklich kein Zugriffsschutz.
export const releaseApproved = false;
