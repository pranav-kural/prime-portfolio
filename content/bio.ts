import type { Education } from '@/lib/types';

export const intro =
  "Glad to have you here. I'm a software engineer at AWS on the S3 Metadata team, focused on distributed systems. Outside of work, I build full-stack apps and open-source GenAI tooling.";

export const now =
  'Building distributed metadata systems on the AWS S3 Metadata team. Off-hours: LLM-powered intent recognition, real-time insight pipelines, and the occasional essay.';

export const background = [
  "I studied Computer Science at the University of Ottawa and earlier completed a Computer Programming diploma at Georgian College. Before AWS I spent a few years at BMO running incident coordination across the bank's mainframe and transaction-processing stack.",
  "I'm a generalist by temperament — happiest when a problem cuts across services, languages, and layers. Lately that's looked like distributed metadata systems by day, and LLM tooling by night.",
];

export const education: Education[] = [
  {
    school: 'University of Ottawa',
    degree: 'Hons. BSc, Computer Science (Cum Laude)',
    period: '2021 — 2024',
  },
  {
    school: 'Georgian College',
    degree: 'Computer Programming, 4.0 CGPA',
    period: '2016 — 2018',
  },
];
