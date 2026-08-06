export interface AdminUser {
  id: string;
  name: string;
  email: string;
  password: string;
  role: "super_admin" | "editor" | "viewer";
  avatar: string;
  lastLogin: string;
  active: boolean;
}

export const adminUsers: AdminUser[] = [
  {
    id: "admin-1",
    name: "Anastasia Petushenko",
    email: "nastia@nastia.studio",
    password: "admin123",
    role: "super_admin",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20young%20female%20photographer%20with%20warm%20smile%2C%20soft%20studio%20lighting%2C%20minimal%20neutral%20background%2C%20warm%20golden%20tones%2C%20portrait%20photography%20style&width=200&height=200&seq=100&orientation=squarish",
    lastLogin: "2026-04-30T09:15:00",
    active: true,
  },
  {
    id: "admin-2",
    name: "Maria Kovalenko",
    email: "maria@nastia.studio",
    password: "editor123",
    role: "editor",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20young%20creative%20woman%20with%20dark%20hair%2C%20warm%20natural%20lighting%2C%20minimal%20beige%20background%2C%20friendly%20expression%2C%20editorial%20portrait%20style&width=200&height=200&seq=101&orientation=squarish",
    lastLogin: "2026-04-28T14:30:00",
    active: true,
  },
  {
    id: "admin-3",
    name: "Dmitry Leonov",
    email: "dmitry@nastia.studio",
    password: "viewer123",
    role: "viewer",
    avatar: "https://readdy.ai/api/search-image?query=Professional%20headshot%20of%20a%20young%20man%20in%20his%20late%20twenties%20with%20short%20hair%20and%20glasses%2C%20warm%20studio%20lighting%2C%20minimal%20background%2C%20confident%20friendly%20expression%2C%20editorial%20portrait&width=200&height=200&seq=102&orientation=squarish",
    lastLogin: "2026-04-25T11:00:00",
    active: false,
  },
];