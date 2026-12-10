const businessProjects = [
  { id: 'rentaccess', icon: 'apartment', color: '#4338ca', secondaryColor: '#0d9488', category: 'propertyManagement' },
  { id: 'surgilearn', icon: 'school', color: '#1d4ed8', secondaryColor: '#14b8a6', category: 'medicalEducation' },
  { id: 'aeromaintain', icon: 'engineering', color: '#334e85', secondaryColor: '#38bdf8', category: 'maintenance' },
  { id: 'peopleflow', icon: 'badge', color: '#0f766e', secondaryColor: '#84cc16', category: 'hr' },
  { id: 'biddrive', icon: 'gavel', color: '#0e7490', secondaryColor: '#d97706', category: 'auctions' },
  { id: 'solnorix', icon: 'hub', color: '#2563eb', category: 'platform' },
  { id: 'farmaplus', icon: 'local_pharmacy', color: '#079669', category: 'pharmacy' },
  { id: 'aquamanager', icon: 'water_drop', color: '#38bdf8', category: 'water' },
  { id: 'creditflow', icon: 'payments', color: '#a78bfa', category: 'finance' },
  { id: 'serviceconnect', icon: 'handyman', color: '#087ee5', secondaryColor: '#ff9700', category: 'services' },
  { id: 'homeassist', icon: 'home_work', color: '#0d9488', category: 'services' },
  { id: 'icpstudio', icon: 'desktop_windows', color: '#f59e0b', category: 'desktop' },
] as const;

const mobileProjects = [
  { id: 'beautybooking', icon: 'content_cut', color: '#ec4899', category: 'beauty' },
  { id: 'medicalcalendar', icon: 'medical_services', color: '#14b8a6', category: 'healthcare' },
  { id: 'foodapp', icon: 'restaurant', color: '#f59e0b', category: 'food' },
] as const;

const allProjects = [...businessProjects, ...mobileProjects] as const;
const projectPriority = ["farmaplus","serviceconnect","solnorix","aquamanager","creditflow","aeromaintain","peopleflow","biddrive","surgilearn","rentaccess","icpstudio","medicalcalendar","foodapp","beautybooking","homeassist"] as const;
export const featuredProjects = [...allProjects].sort(
  (a, b) => projectPriority.indexOf(a.id) - projectPriority.indexOf(b.id),
);

export const mobileGallery = [
  { file: 'cover.png', key: 'cover' },
  { file: 'home.png', key: 'homeScreen' },
  { file: 'module-01.png', key: 'module' },
  { file: 'module-02.png', key: 'module' },
] as const;

export const projectGallery = [
  { file: 'cover.png', key: 'cover' },
  { file: 'login.png', key: 'login' },
  { file: 'dashboard.png', key: 'dashboard' },
  { file: 'module-01.png', key: 'module' },
  { file: 'module-02.png', key: 'module' },
] as const;

export const pharmacyGallery = [
  { file: 'admin/dashboard.png', key: 'pharmacyDashboard' },
  { file: 'admin/products.png', key: 'pharmacyProducts' },
  { file: 'admin/inventory.png', key: 'pharmacyInventory' },
  { file: 'admin/orders.png', key: 'pharmacyOrders' },
  { file: 'admin/payments.png', key: 'pharmacyPayments' },
  { file: 'customer-app/login.png', key: 'customerLogin' },
  { file: 'customer-app/home.png', key: 'customerHome' },
  { file: 'customer-app/product.png', key: 'customerProduct' },
  { file: 'customer-app/cart.png', key: 'customerCart' },
  { file: 'customer-app/checkout.png', key: 'customerCheckout' },
  { file: 'customer-app/tracking.png', key: 'customerTracking' },
  { file: 'delivery-app/home.png', key: 'courierHome' },
  { file: 'delivery-app/route.png', key: 'courierRoute' },
] as const;

export interface ProjectDetails {
  cover?: string;
  components?: readonly { key: string; icon: string }[];
  descriptionSections?: readonly string[];
  technologies: readonly string[];
  technologiesToConfirm?: readonly string[];
  images: readonly { file: string; key: string }[];
}

// Only add technologies once the original stack or reconstruction stack is confirmed.
export const projectDetails: Record<FeaturedProject['id'], ProjectDetails> = {
  rentaccess: {
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'residentApp', icon: 'smartphone' }, { key: 'lobby', icon: 'verified_user' }],
    technologies: ['React', 'React Native', 'Expo'],
    technologiesToConfirm: ["JavaScript","HTML5","CSS3","Node.js","Express","MySQL","SQLite","SQL","Socket.IO","Git","Postman"],
    images: projectGallery,
    descriptionSections: ['admin', 'apartments', 'rent', 'visitors', 'lobby', 'events', 'mobile', 'architecture'],
  },
  surgilearn: {
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'courseWeb', icon: 'language' }, { key: 'courseApp', icon: 'smartphone' }],
    technologies: ['React', 'React Native', 'Expo', 'Node.js'],
    technologiesToConfirm: ["JavaScript","HTML5","CSS3","Express","MySQL","SQLite","SQL","Socket.IO","Git","Postman"],
    images: projectGallery,
    descriptionSections: ['admin', 'mobile', 'web', 'forms', 'calendar', 'certificates', 'architecture'],
  },
  aeromaintain: {
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'technicianWorkspace', icon: 'engineering' }],
    technologies: [],
    technologiesToConfirm: ["Node.js","Express","Socket.IO","Git","Postman"],
    images: projectGallery,
    descriptionSections: ['intake', 'workorders', 'progress', 'logs', 'inventory', 'costs', 'status'],
  },
  peopleflow: {
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'employeePortal', icon: 'badge' }],
    technologies: [],
    technologiesToConfirm: ["Node.js","Express","Git","Postman"],
    images: projectGallery,
    descriptionSections: ['employees', 'attendance', 'payroll', 'overview', 'payslips', 'leave'],
  },
  biddrive: {
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'auctionWeb', icon: 'language' }],
    technologies: ['Vue', 'Quasar', 'JavaScript', 'Node.js', 'Express', 'Socket.IO', 'Git'],
    technologiesToConfirm: ["HTML5","CSS3","Postman"],
    images: projectGallery,
    descriptionSections: ['admin', 'business', 'public', 'bidding', 'giveaway', 'architecture'],
  },
  solnorix: {
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'customer', icon: 'smartphone' }],
    technologies: ["Vue","Quasar","TypeScript","Node.js","NestJS","Express","PostgreSQL","Prisma","SQL","MongoDB","Mongoose","Socket.IO","Pinia","Vue Router","Vite","PWA","Workbox","Leaflet","Web Push","JWT","AWS SDK (S3)","Sharp","Swagger / OpenAPI","pnpm","Turborepo","Docker","Git","GitHub","Railway","Aiven","DigitalOcean","Linux","systemd","Vitest","Supertest","Oxlint","Prettier"],
    technologiesToConfirm: ["Postman"],
    images: projectGallery,
    descriptionSections: ['admin', 'modules', 'architecture', 'storage', 'infra'],
  },
  farmaplus: {
    cover: 'logo.png',
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'web', icon: 'language' }, { key: 'customer', icon: 'smartphone' }, { key: 'delivery', icon: 'local_shipping' }],
    technologies: ['React', 'React Native', 'Expo', 'Node.js', 'SQL', 'MySQL', 'Sequelize', 'MySQL Workbench', 'Firebase', 'Stripe', 'PayPal', 'DigitalOcean', 'Git', 'GitHub'],
    technologiesToConfirm: ["HTML5","CSS3","JavaScript","Express","SQLite","Postman"],
    images: pharmacyGallery,
    descriptionSections: ['admin', 'commerce', 'customer', 'delivery', 'payments', 'workflow'],
  },
  aquamanager: {
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'customer', icon: 'smartphone' }],
    technologies: ['Vue', 'Quasar', 'TypeScript', 'Node.js', 'NestJS', 'Prisma', 'SQL', 'PostgreSQL', 'Docker', 'Git', 'GitHub', 'PWA', 'Railway', 'Leaflet', 'Socket.IO', 'DigitalOcean'],
    technologiesToConfirm: ["Postman"],
    images: projectGallery,
    descriptionSections: ['admin', 'clients', 'routes', 'sales', 'containers', 'finance', 'cash', 'customer', 'architecture'],
  },
  creditflow: {
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'collector', icon: 'route' }],
    technologies: ['Vue', 'Quasar', 'TypeScript', 'Node.js', 'NestJS', 'Prisma', 'SQL', 'PostgreSQL', 'Docker', 'Git', 'GitHub', 'Leaflet', 'Socket.IO', 'DigitalOcean'],
    technologiesToConfirm: ["Postman"],
    images: projectGallery,
    descriptionSections: ['admin', 'clients', 'requests', 'installments', 'amortization', 'payments', 'arrears', 'routes', 'collector', 'architecture'],
  },
  serviceconnect: {
    cover: 'logo.png',
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'customer', icon: 'smartphone' }, { key: 'technician', icon: 'handyman' }],
    technologies: ['React', 'React Native', 'Expo', 'Node.js', 'SQL', 'MySQL', 'Sequelize', 'MySQL Workbench', 'DigitalOcean', 'Git', 'GitHub'],
    technologiesToConfirm: ["HTML5","CSS3","JavaScript","Express","SQLite","Postman"],
    images: [
      { file: 'Service Connect Dashboard Showcase-1.png', key: 'serviceDashboard' },
      { file: 'Service Connect_ Gestión Técnica Integral-2.png', key: 'serviceWorkflow' },
      { file: 'Service Connect Customer App Showcase-3.png', key: 'serviceCustomer' },
      { file: 'Service Connect Technician App Showcase-4.png', key: 'serviceTechnician' },
    ],
    descriptionSections: ['admin', 'customer', 'technician', 'workflow'],
  },
  icpstudio: {
    technologies: ['Vue', 'Quasar', 'TypeScript', 'Electron', 'Pinia', 'Vite', 'Git', 'GitHub', 'DigitalOcean'],
    images: projectGallery,
    descriptionSections: ['songs', 'media', 'live', 'remote', 'calendar', 'tools', 'architecture'],
  },
  beautybooking: {
    technologies: ['React Native', 'Expo', 'Vue', 'Quasar', 'Node.js', 'MongoDB', 'Socket.IO', 'DigitalOcean', 'Git', 'GitHub'],
    technologiesToConfirm: ["Express","Postman"],
    images: mobileGallery,
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'customer', icon: 'smartphone' }],
    descriptionSections: ['admin', 'discovery', 'profiles', 'queue', 'appointments', 'notifications', 'cancellations', 'realtime'],
  },
  medicalcalendar: {
    technologies: ['Vue', 'Quasar', 'MongoDB', 'Socket.IO', 'Node.js', 'DigitalOcean', 'Git', 'GitHub'],
    technologiesToConfirm: ["JavaScript","HTML5","CSS3","Express","Postman"],
    images: mobileGallery,
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'doctor', icon: 'medical_services' }, { key: 'patientWeb', icon: 'language' }],
    descriptionSections: ['admin', 'doctor', 'calendar', 'patient', 'telemedicine', 'records'],
  },
  homeassist: {
    technologies: ['BootstrapVue', 'Vue', 'Node.js', 'Socket.IO', 'DigitalOcean', 'Git', 'GitHub'],
    technologiesToConfirm: ["Express","Postman"],
    images: projectGallery,
    components: [{ key: 'admin', icon: 'dashboard' }],
    descriptionSections: ['admin', 'search', 'conditions', 'scope'],
  },
  foodapp: {
    technologies: ['React', 'React Native', 'Expo', 'Node.js', 'SQL', 'MySQL', 'Sequelize', 'MySQL Workbench', 'DigitalOcean', 'Git', 'GitHub'],
    technologiesToConfirm: ["HTML5","CSS3","JavaScript","Express","SQLite","Postman"], images: mobileGallery,
    components: [{ key: 'admin', icon: 'dashboard' }, { key: 'customer', icon: 'smartphone' }, { key: 'delivery', icon: 'local_shipping' }],
    descriptionSections: ['admin', 'customer', 'ordering', 'delivery', 'workflow'],
  },
};

export const projectImageFolders: Record<FeaturedProject['id'], string> = {
  rentaccess: 'rent-access',
  surgilearn: 'surgi-learn',
  aeromaintain: 'aero-maintain',
  peopleflow: 'peopleflow-hr',
  biddrive: 'bid-drive',
  solnorix: 'solnorix',
  farmaplus: 'pharmacy-system',
  aquamanager: 'water-distribution',
  creditflow: 'loan-system',
  serviceconnect: 'service-app',
  icpstudio: 'icp-studio',
  beautybooking: 'beauty-booking',
  medicalcalendar: 'medical-calendar',
  foodapp: 'food-application',
  homeassist: 'home-assist',
};

export function projectImageUrl(id: FeaturedProject['id'], file: string) {
  return import.meta.env.BASE_URL + 'images/projects/' + projectImageFolders[id] + '/' + file;
}

export type FeaturedProject = (typeof featuredProjects)[number];
export function isMobileProject(id: string) { return mobileProjects.some((project) => project.id === id); }
