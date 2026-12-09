export const featuredProjects = [
  { id: 'farmaplus', icon: 'local_pharmacy', color: '#14b8a6', category: 'pharmacy' },
  { id: 'aquamanager', icon: 'water_drop', color: '#38bdf8', category: 'water' },
  { id: 'creditflow', icon: 'payments', color: '#a78bfa', category: 'finance' },
  { id: 'deliverygo', icon: 'local_shipping', color: '#ec4899', category: 'logistics' },
  { id: 'serviceconnect', icon: 'handyman', color: '#3b82f6', category: 'services' },
  { id: 'icpstudio', icon: 'desktop_windows', color: '#f59e0b', category: 'desktop' },
] as const;

export const projectGallery = [
  { file: 'cover.png', key: 'cover' },
  { file: 'login.png', key: 'login' },
  { file: 'dashboard.png', key: 'dashboard' },
  { file: 'module-01.png', key: 'module' },
  { file: 'module-02.png', key: 'module' },
] as const;

export interface ProjectDetails {
  technologies: readonly string[];
  images: readonly { file: string; key: string }[];
}

// Only add technologies once the original stack or reconstruction stack is confirmed.
export const projectDetails: Record<(typeof featuredProjects)[number]['id'], ProjectDetails> = {
  farmaplus: { technologies: [], images: projectGallery },
  aquamanager: { technologies: [], images: projectGallery },
  creditflow: { technologies: [], images: projectGallery },
  deliverygo: { technologies: [], images: projectGallery },
  serviceconnect: { technologies: [], images: projectGallery },
  icpstudio: { technologies: [], images: projectGallery },
};

export function projectImageUrl(id: string, file: string) {
  return import.meta.env.BASE_URL + 'images/projects/' + id + '/' + file;
}

export type FeaturedProject = (typeof featuredProjects)[number];
