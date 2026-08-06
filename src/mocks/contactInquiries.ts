export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  phone: string;
  sessionType: string;
  preferredDate: string;
  message: string;
  source: string;
  submittedAt: string;
  status: "new" | "contacted" | "quoted" | "booked" | "closed";
}

export const contactInquiries: ContactInquiry[] = [
  {
    id: "inq-1",
    name: "Ekaterina Volkova",
    email: "katya.volkova@mail.by",
    phone: "+375 29 654-23-11",
    sessionType: "portrait",
    preferredDate: "2026-05-18",
    message:
      "Hi Nastia! I would love to book a portrait session for my 30th birthday. I want something elegant and timeless, maybe in a park or studio setting. I am flexible with dates but prefer the weekend. Can we discuss the styling and location?",
    source: "Instagram",
    submittedAt: "2026-04-28T10:30:00",
    status: "new",
  },
  {
    id: "inq-2",
    name: "Alexey Morozov",
    email: "alexey.morozov@company.by",
    phone: "+375 33 221-89-45",
    sessionType: "corporate",
    preferredDate: "2026-05-25",
    message:
      "We need a team headshot session for our marketing department. There are 8 people total. We would like a modern office look with clean backgrounds. Can you come to our office in Minsk city center?",
    source: "Google",
    submittedAt: "2026-04-27T14:15:00",
    status: "contacted",
  },
  {
    id: "inq-3",
    name: "Tatiana & Sergey Belkin",
    email: "belkin.family@gmail.com",
    phone: "+375 29 112-33-44",
    sessionType: "family",
    preferredDate: "2026-06-05",
    message:
      "We are a family of four (two kids aged 5 and 8) looking for a family outdoor session. We would love golden hour light and an autumn backdrop if possible. We want candid, natural photos rather than posed shots.",
    source: "Referral",
    submittedAt: "2026-04-26T09:00:00",
    status: "quoted",
  },
  {
    id: "inq-4",
    name: "Natalya Gromova",
    email: "natalya.gromova@work.by",
    phone: "+375 44 555-77-88",
    sessionType: "maternity",
    preferredDate: "2026-05-12",
    message:
      "I am 32 weeks pregnant and would love a maternity session. I prefer a soft, ethereal studio look with warm tones. Can you do hair and makeup on site? I am looking at the Signature package.",
    source: "Instagram",
    submittedAt: "2026-04-25T16:45:00",
    status: "booked",
  },
  {
    id: "inq-5",
    name: "Dmitry Kozlov",
    email: "d.kozlov@event.by",
    phone: "+375 29 333-99-00",
    sessionType: "event",
    preferredDate: "2026-06-15",
    message:
      "We are organizing a corporate anniversary gala for 200 guests at the Minsk Marriott. We need event coverage for about 4 hours, including candid shots, group photos, and key moments. Could you provide a quote?",
    source: "VK",
    submittedAt: "2026-04-24T11:20:00",
    status: "closed",
  },
  {
    id: "inq-6",
    name: "Irina Sidorova",
    email: "irina.sidorova@mail.ru",
    phone: "+375 33 777-12-34",
    sessionType: "portrait",
    preferredDate: "2026-05-22",
    message:
      "I would love a creative portrait session in an urban setting. I am a musician and would like to incorporate my instrument. Do you have experience with artistic portraits?",
    source: "Referral",
    submittedAt: "2026-04-23T13:00:00",
    status: "new",
  },
  {
    id: "inq-7",
    name: "Pavel Antonov",
    email: "pavel.antonov@tech.by",
    phone: "+375 29 444-66-77",
    sessionType: "corporate",
    preferredDate: "2026-05-30",
    message:
      "Our startup team (6 people) needs branding photos for our website and social media. We want a mix of individual headshots and team shots in a modern, casual style. Budget is around 800 BYN.",
    source: "Google",
    submittedAt: "2026-04-22T08:45:00",
    status: "contacted",
  },
];