export const fundraising = {
  // Bewusst keine IBAN und kein Zahlungslink vor dokumentierter Vorstandsfreigabe.
  paymentsApproved: false,
  membershipFeeEUR: 20, // gemäß bestehendem öffentlich zugänglichen Beitrittsantrag; vor Go-live prüfen
  applicationApproved: false,
} as const;
