export interface GalleryPhoto {
  id: string;
  url: string;
  thumbUrl: string;
  alt: string;
}

export interface ClientGallery {
  token: string;
  clientName: string;
  expiryDate: string;
  photoQuota: number;
  photos: GalleryPhoto[];
  status: "active" | "validated" | "expired";
}

export const clientGalleries: ClientGallery[] = [
  {
    token: "demo-gallery-2024",
    clientName: "Olga & Family",
    expiryDate: "2026-06-01",
    photoQuota: 15,
    status: "active",
    photos: [
      {
        id: "g1",
        url: "https://readdy.ai/api/search-image?query=Warm%20family%20portrait%20in%20golden%20autumn%20park%20light%2C%20mother%20and%20child%20laughing%20together%2C%20soft%20natural%20backlight%2C%20warm%20earth%20tones%2C%20professional%20lifestyle%20photography%20with%20shallow%20depth%20of%20field&width=800&height=600&seq=20&orientation=landscape",
        thumbUrl: "https://readdy.ai/api/search-image?query=Warm%20family%20portrait%20in%20golden%20autumn%20park%20light%2C%20mother%20and%20child%20laughing%20together%2C%20soft%20natural%20backlight%2C%20warm%20earth%20tones%2C%20professional%20lifestyle%20photography%20with%20shallow%20depth%20of%20field&width=400&height=300&seq=20&orientation=landscape",
        alt: "Family portrait autumn",
      },
      {
        id: "g2",
        url: "https://readdy.ai/api/search-image?query=Elegant%20family%20photo%20in%20studio%20with%20warm%20neutral%20backdrop%2C%20parents%20with%20two%20children%20sitting%20together%2C%20soft%20window%20light%2C%20minimalist%20warm%20tones%2C%20professional%20family%20photography&width=800&height=600&seq=21&orientation=landscape",
        thumbUrl: "https://readdy.ai/api/search-image?query=Elegant%20family%20photo%20in%20studio%20with%20warm%20neutral%20backdrop%2C%20parents%20with%20two%20children%20sitting%20together%2C%20soft%20window%20light%2C%20minimalist%20warm%20tones%2C%20professional%20family%20photography&width=400&height=300&seq=21&orientation=landscape",
        alt: "Family studio portrait",
      },
      {
        id: "g3",
        url: "https://readdy.ai/api/search-image?query=Playful%20family%20moment%20outdoors%20with%20children%20running%20in%20a%20meadow%2C%20golden%20hour%20sunlight%2C%20candid%20joyful%20expressions%2C%20warm%20summer%20tones%2C%20lifestyle%20photography%20with%20natural%20light&width=800&height=600&seq=22&orientation=landscape",
        thumbUrl: "https://readdy.ai/api/search-image?query=Playful%20family%20moment%20outdoors%20with%20children%20running%20in%20a%20meadow%2C%20golden%20hour%20sunlight%2C%20candid%20joyful%20expressions%2C%20warm%20summer%20tones%2C%20lifestyle%20photography%20with%20natural%20light&width=400&height=300&seq=22&orientation=landscape",
        alt: "Family outdoor play",
      },
      {
        id: "g4",
        url: "https://readdy.ai/api/search-image?query=Candid%20family%20cooking%20together%20in%20a%20warm%20kitchen%2C%20parents%20teaching%20child%20to%20bake%2C%20cozy%20home%20atmosphere%2C%20soft%20warm%20interior%20lighting%2C%20documentary%20style%20family%20photography&width=800&height=1000&seq=23&orientation=portrait",
        thumbUrl: "https://readdy.ai/api/search-image?query=Candid%20family%20cooking%20together%20in%20a%20warm%20kitchen%2C%20parents%20teaching%20child%20to%20bake%2C%20cozy%20home%20atmosphere%2C%20soft%20warm%20interior%20lighting%2C%20documentary%20style%20family%20photography&width=400&height=500&seq=23&orientation=portrait",
        alt: "Family kitchen moment",
      },
      {
        id: "g5",
        url: "https://readdy.ai/api/search-image?query=Family%20walking%20hand%20in%20hand%20on%20a%20path%20through%20autumn%20forest%2C%20warm%20golden%20leaves%20falling%2C%20back%20view%20silhouette%20style%2C%20warm%20amber%20tones%2C%20artistic%20family%20photography&width=800&height=600&seq=24&orientation=landscape",
        thumbUrl: "https://readdy.ai/api/search-image?query=Family%20walking%20hand%20in%20hand%20on%20a%20path%20through%20autumn%20forest%2C%20warm%20golden%20leaves%20falling%2C%20back%20view%20silhouette%20style%2C%20warm%20amber%20tones%2C%20artistic%20family%20photography&width=400&height=300&seq=24&orientation=landscape",
        alt: "Family autumn walk",
      },
      {
        id: "g6",
        url: "https://readdy.ai/api/search-image?query=Tender%20close-up%20of%20parent%20holding%20childs%20hand%2C%20soft%20warm%20bokeh%20background%2C%20intimate%20family%20detail%20shot%2C%20warm%20golden%20tones%2C%20emotional%20family%20photography&width=800&height=800&seq=25&orientation=squarish",
        thumbUrl: "https://readdy.ai/api/search-image?query=Tender%20close-up%20of%20parent%20holding%20childs%20hand%2C%20soft%20warm%20bokeh%20background%2C%20intimate%20family%20detail%20shot%2C%20warm%20golden%20tones%2C%20emotional%20family%20photography&width=400&height=400&seq=25&orientation=squarish",
        alt: "Holding hands detail",
      },
      {
        id: "g7",
        url: "https://readdy.ai/api/search-image?query=Family%20picnic%20by%20a%20lake%20at%20sunset%2C%20parents%20with%20children%20sitting%20on%20blanket%2C%20warm%20golden%20reflection%20on%20water%2C%20relaxed%20happy%20atmosphere%2C%20lifestyle%20photography&width=800&height=600&seq=26&orientation=landscape",
        thumbUrl: "https://readdy.ai/api/search-image?query=Family%20picnic%20by%20a%20lake%20at%20sunset%2C%20parents%20with%20children%20sitting%20on%20blanket%2C%20warm%20golden%20reflection%20on%20water%2C%20relaxed%20happy%20atmosphere%2C%20lifestyle%20photography&width=400&height=300&seq=26&orientation=landscape",
        alt: "Lake picnic sunset",
      },
      {
        id: "g8",
        url: "https://readdy.ai/api/search-image?query=Children%20playing%20with%20bubbles%20in%20a%20garden%2C%20joyful%20candid%20expressions%2C%20soft%20warm%20backlight%2C%20dreamy%20bokeh%2C%20family%20lifestyle%20photography%20with%20warm%20summer%20tones&width=800&height=1000&seq=27&orientation=portrait",
        thumbUrl: "https://readdy.ai/api/search-image?query=Children%20playing%20with%20bubbles%20in%20a%20garden%2C%20joyful%20candid%20expressions%2C%20soft%20warm%20backlight%2C%20dreamy%20bokeh%2C%20family%20lifestyle%20photography%20with%20warm%20summer%20tones&width=400&height=500&seq=27&orientation=portrait",
        alt: "Bubbles play",
      },
      {
        id: "g9",
        url: "https://readdy.ai/api/search-image?query=Family%20hugging%20tightly%20in%20a%20cozy%20living%20room%20with%20fireplace%2C%20warm%20soft%20ambient%20light%2C%20genuine%20smiles%20and%20closeness%2C%20intimate%20family%20moment%2C%20warm%20earth%20tones&width=800&height=600&seq=28&orientation=landscape",
        thumbUrl: "https://readdy.ai/api/search-image?query=Family%20hugging%20tightly%20in%20a%20cozy%20living%20room%20with%20fireplace%2C%20warm%20soft%20ambient%20light%2C%20genuine%20smiles%20and%20closeness%2C%20intimate%20family%20moment%2C%20warm%20earth%20tones&width=400&height=300&seq=28&orientation=landscape",
        alt: "Family group hug",
      },
      {
        id: "g10",
        url: "https://readdy.ai/api/search-image?query=Father%20lifting%20child%20up%20in%20the%20air%20against%20a%20bright%20sky%2C%20joyful%20playful%20moment%2C%20warm%20golden%20backlight%20creating%20a%20halo%2C%20silhouette%20style%20with%20warm%20tones%2C%20emotional%20family%20photography&width=800&height=800&seq=29&orientation=squarish",
        thumbUrl: "https://readdy.ai/api/search-image?query=Father%20lifting%20child%20up%20in%20the%20air%20against%20a%20bright%20sky%2C%20joyful%20playful%20moment%2C%20warm%20golden%20backlight%20creating%20a%20halo%2C%20silhouette%20style%20with%20warm%20tones%2C%20emotional%20family%20photography&width=400&height=400&seq=29&orientation=squarish",
        alt: "Father and child play",
      },
      {
        id: "g11",
        url: "https://readdy.ai/api/search-image?query=Family%20reading%20a%20book%20together%20on%20a%20sofa%2C%20warm%20interior%20light%2C%20cozy%20blanket%2C%20peaceful%20intimate%20moment%2C%20soft%20warm%20tones%2C%20lifestyle%20family%20photography&width=800&height=600&seq=30&orientation=landscape",
        thumbUrl: "https://readdy.ai/api/search-image?query=Family%20reading%20a%20book%20together%20on%20a%20sofa%2C%20warm%20interior%20light%2C%20cozy%20blanket%2C%20peaceful%20intimate%20moment%2C%20soft%20warm%20tones%2C%20lifestyle%20family%20photography&width=400&height=300&seq=30&orientation=landscape",
        alt: "Reading together",
      },
      {
        id: "g12",
        url: "https://readdy.ai/api/search-image?query=Family%20portrait%20with%20everyone%20wearing%20coordinated%20warm%20neutral%20tones%2C%20soft%20studio%20light%2C%20clean%20minimal%20background%2C%20professional%20family%20photography%20with%20warm%20cream%20and%20beige%20colors&width=800&height=600&seq=31&orientation=landscape",
        thumbUrl: "https://readdy.ai/api/search-image?query=Family%20portrait%20with%20everyone%20wearing%20coordinated%20warm%20neutral%20tones%2C%20soft%20studio%20light%2C%20clean%20minimal%20background%2C%20professional%20family%20photography%20with%20warm%20cream%20and%20beige%20colors&width=400&height=300&seq=31&orientation=landscape",
        alt: "Coordinated family portrait",
      },
    ],
  },
];