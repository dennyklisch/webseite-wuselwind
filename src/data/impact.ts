import { getCollection } from 'astro:content';
export async function getImpact2026() {
  const projects = (await getCollection('projects', ({ data }) =>
    data.year === 2026 && data.status === 'umgesetzt' && data.releaseApproved
  )).sort((a,b) => a.data.order - b.data.order);
  const totalCents = projects.reduce((sum,p) => sum + (p.data.amountCents ?? 0),0);
  return { projects, totalCents };
}
export function formatEuro(cents: number) {
  return new Intl.NumberFormat('de-DE',{ minimumFractionDigits: cents % 100 ? 2 : 0, maximumFractionDigits: 2 }).format(cents / 100) + ' €';
}
export const roadmap2027 = [
  { title: 'Zumba / Tanzen', votes: 17 },
  { title: 'Resilienztraining', votes: 13 },
  { title: 'Kindertheater', votes: 11 },
  { title: 'Kinderyoga', votes: 8 },
  { title: '3D-Drucker', votes: 8 },
] as const;
export const totalVotes = roadmap2027.reduce((sum, idea) => sum + idea.votes, 0);
export const donor2026 = { name: 'Nassauische Sparkasse', amountCents: 50000 } as const;
