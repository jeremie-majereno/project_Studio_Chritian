export interface GalleryComment {
  id: string;
  galleryToken: string;
  clientName: string;
  text: string;
  createdAt: string;
}

export const galleryComments: GalleryComment[] = [
  {
    id: "cmt-1",
    galleryToken: "demo-gallery-2024",
    clientName: "Olga",
    text: "These photos are absolutely stunning! I love how you captured the golden light in the park shots. The kids look so natural and happy. Thank you so much for this beautiful gallery.",
    createdAt: "2026-04-05T15:20:00",
  },
  {
    id: "cmt-2",
    galleryToken: "demo-gallery-2024",
    clientName: "Olga",
    text: "I selected my 15 favorites. The candid kitchen moments are my absolute favorite — they feel so warm and real. Can you do a little extra retouch on photo #4?",
    createdAt: "2026-04-06T10:45:00",
  },
  {
    id: "cmt-3",
    galleryToken: "gallery-daria-2024",
    clientName: "Daria",
    text: "The portraits are gorgeous! My family is going to love these. I appreciate the quick turnaround time too.",
    createdAt: "2026-03-20T18:00:00",
  },
];