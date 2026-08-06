export interface Lead {
  id: string;
  name: string;
  email: string;
  sessionType: string;
  date: string;
  amount: number;
  status: "inquiry" | "quote" | "deposit" | "done" | "delivered";
  priority: "low" | "medium" | "high";
  notes: string;
}

export interface AdminGallery {
  id: string;
  clientName: string;
  email: string;
  token: string;
  created: string;
  expiry: string;
  status: "active" | "validated" | "expired";
  selectionsCount: number;
  quota: number;
}

export const leads: Lead[] = [
  {
    id: "1",
    name: "Anna Koval",
    email: "anna@example.com",
    sessionType: "portrait",
    date: "2026-05-10",
    amount: 650,
    status: "inquiry",
    priority: "medium",
    notes: "Requested spring outdoor session",
  },
  {
    id: "2",
    name: "Mikhail Petrov",
    email: "mikhail@company.by",
    sessionType: "corporate",
    date: "2026-05-15",
    amount: 1200,
    status: "quote",
    priority: "high",
    notes: "Team of 12 people",
  },
  {
    id: "3",
    name: "Elena & Dima",
    email: "elena@example.com",
    sessionType: "family",
    date: "2026-05-08",
    amount: 650,
    status: "deposit",
    priority: "medium",
    notes: "Autumn-themed family shoot",
  },
  {
    id: "4",
    name: "Victoria Smirnova",
    email: "victoria@example.com",
    sessionType: "maternity",
    date: "2026-04-28",
    amount: 350,
    status: "done",
    priority: "low",
    notes: "Studio session completed",
  },
  {
    id: "5",
    name: "Artem Belov",
    email: "artem@example.com",
    sessionType: "event",
    date: "2026-04-15",
    amount: 1200,
    status: "delivered",
    priority: "medium",
    notes: "Corporate anniversary event",
  },
  {
    id: "6",
    name: "Maria Sokol",
    email: "maria@example.com",
    sessionType: "portrait",
    date: "2026-05-20",
    amount: 350,
    status: "inquiry",
    priority: "low",
    notes: "First time client referral",
  },
];

export const adminGalleries: AdminGallery[] = [
  {
    id: "1",
    clientName: "Olga & Family",
    email: "olga@example.com",
    token: "demo-gallery-2024",
    created: "2026-04-01",
    expiry: "2026-06-01",
    status: "active",
    selectionsCount: 8,
    quota: 15,
  },
  {
    id: "2",
    clientName: "Daria Solovieva",
    email: "daria@example.com",
    token: "gallery-daria-2024",
    created: "2026-03-15",
    expiry: "2026-05-15",
    status: "validated",
    selectionsCount: 30,
    quota: 30,
  },

];