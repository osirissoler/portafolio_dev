export const featuredProjects = [
  { id: 'farmaplus', icon: 'local_pharmacy', color: '#14b8a6', category: 'pharmacy' },
  { id: 'aquamanager', icon: 'water_drop', color: '#38bdf8', category: 'water' },
  { id: 'creditflow', icon: 'payments', color: '#a78bfa', category: 'finance' },
  { id: 'deliverygo', icon: 'local_shipping', color: '#ec4899', category: 'logistics' },
  { id: 'serviceconnect', icon: 'handyman', color: '#3b82f6', category: 'services' },
  { id: 'icpstudio', icon: 'desktop_windows', color: '#f59e0b', category: 'desktop' },
] as const;

export type FeaturedProject = (typeof featuredProjects)[number];
