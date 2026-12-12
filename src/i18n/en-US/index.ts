export default {
  header: {
    spaceOff: 'Disable spacecraft animation',
    spaceOn: 'Enable spacecraft animation',
    menu: 'Menu',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    preferences: 'Preferences',
    role: 'Software Developer',
    navigation: 'Main navigation',
    language: 'Language',
    lightMode: 'Switch to light mode',
    darkMode: 'Switch to dark mode',
  },
  nav: {
    home: 'Home',
    projects: 'Projects',
    skills: 'Skills',
    about: 'About',
    contact: 'Contact',
  },
  hero: {
    greeting: "Hello, I'm",
    description:
      'I build modern, scalable and user-centered software solutions that solve real-world problems, from business systems and web platforms to full-stack applications and dashboards.',
    explore: 'Explore Projects',
    contact: 'Contact Me',
    imageAlt: 'Osiris Soler in a software development workspace',
    imagePlaceholder: 'Personal workspace photograph — pending',
  },
  highlights: {
    title: 'Professional highlights',
    projects: 'Projects contributed to',
    domains: 'Business domains',
    years: 'Years of experience',
    focus: 'Problem-solving focus',
    languages: 'Portfolio languages',
    languageNames: 'English & Spanish',
  },
  featured: {
    technologiesReviewTitle: 'Tools and technologies pending confirmation',
    technologiesReviewNote:
      'Common technologies across these projects; their use in this specific system is pending confirmation.',
    viewAll: 'View all projects',
    viewCarousel: 'Back to carousel',
    pauseAuto: 'Pause automatic scrolling',
    resumeAuto: 'Resume automatic scrolling',
    mobileTag: 'Mobile app',
    details: 'View project',
    closeDetails: 'Close project',
    enlarge: 'Full screen',
    descriptionTitle: 'Project overview',
    technologiesTitle: 'Technologies used',
    technologiesPending: 'Technology stack to be confirmed.',
    galleryNotice: 'Illustrative portfolio showcase. Original enterprise assets are not included.',
    galleryLabels: {
      serviceDashboard: 'Administration panel and apps',
      serviceWorkflow: 'Integrated technical service management',
      serviceCustomer: 'Customer application',
      serviceTechnician: 'Technician application',
      pharmacyDashboard: 'Dashboard',
      pharmacyProducts: 'Products',
      pharmacyInventory: 'Inventory',
      pharmacyOrders: 'Orders',
      pharmacyPayments: 'Payments',
      customerLogin: 'Customer · Login',
      customerHome: 'Customer · Home',
      customerProduct: 'Customer · Product',
      customerCart: 'Customer · Cart',
      customerCheckout: 'Customer · Checkout',
      customerTracking: 'Customer · Tracking',
      courierHome: 'Courier · Home',
      courierRoute: 'Courier · Route',
      homeScreen: 'Home screen',
      cover: 'Cover',
      login: 'Login',
      dashboard: 'Dashboard',
      module: 'Module',
    },
    componentsTitle: 'System components',
    componentLabels: {
      residentApp: 'Resident mobile application',
      lobby: 'Reception and access control workspace',
      courseWeb: 'Web portal & landing page',
      courseApp: 'Mobile course application',
      technicianWorkspace: 'Technician workspace',
      employeePortal: 'Employee portal',
      auctionWeb: 'Auction web portal',
      admin: 'Administration panel',
      web: 'Web storefront',
      customer: 'Customer application',
      delivery: 'Courier application',
      technician: 'Technician application',
      collector: 'Collector workspace',
      doctor: 'Doctor workspace',
      patientWeb: 'Patient web application',
    },
    systemSections: {
      rentaccess: {
        admin: {
          title: 'Administration panel',
          body: 'Centralized management of apartments, tenants, rentals, monthly payments and occupancy-related information.',
        },
        apartments: {
          title: 'Apartments and tenants',
          body: 'Records of each apartment, its rental arrangements and the people residing in it.',
        },
        rent: {
          title: 'Rental and payment tracking',
          body: 'Tracking of rentals and monthly payments associated with each apartment and tenant.',
        },
        visitors: {
          title: 'Visitor notification and authorization',
          body: 'Residents could notify management in advance of expected visits. The system supported checking whether a person was authorized to access a particular apartment.',
        },
        lobby: {
          title: 'Lobby access control',
          body: 'Reception staff could verify visitor information and authorization before allowing access to residential units.',
        },
        events: {
          title: 'Residential events and activities',
          body: 'Advance registration and notification of events or activities scheduled in apartments to facilitate coordination with management.',
        },
        mobile: {
          title: 'Resident mobile application',
          body: 'A mobile interface connected to the residential management system to facilitate tenant communication and access to relevant information.',
        },
        architecture: {
          title: 'Interface architecture',
          body: 'A React web administration panel and a React Native and Expo mobile application.',
        },
      },
      surgilearn: {
        admin: {
          title: 'Administration panel',
          body: 'Management of courses, workshops, purchases and enrollments. Scheduling course start and end dates, managing appointments and generating certificates.',
        },
        mobile: {
          title: 'Mobile application',
          body: 'An application for surgeons to browse and purchase available courses and workshops.',
        },
        web: {
          title: 'Landing page and web portal',
          body: 'A public informational website with authenticated access to course details, certificates and a personal calendar of activities and appointments.',
        },
        forms: {
          title: 'Forms and enrollment',
          body: 'Collection of required information through forms associated with enrollment and certification processes.',
        },
        calendar: {
          title: 'Calendar and appointments',
          body: 'Organization and review of course and workshop dates, along with appointments related to education and certification.',
        },
        certificates: {
          title: 'Certification management',
          body: 'Administrative generation of certificates and access to corresponding documents through the participant portal.',
        },
        architecture: {
          title: 'Cross-platform architecture',
          body: 'React web interfaces, a React Native and Expo mobile application, and Node.js backend services.',
        },
      },
      aeromaintain: {
        intake: {
          title: 'Equipment intake and diagnostics',
          body: 'Registration of incoming engines, equipment and machinery, documenting initial condition, identified issues and required work.',
        },
        workorders: {
          title: 'Work orders and technician assignment',
          body: 'Each piece of equipment could require multiple maintenance or repair tasks, each assigned to an employee, installer or technician responsible for completing it.',
        },
        progress: {
          title: 'Real-time progress tracking',
          body: 'Live visibility into individual task progress and completion percentages as technicians updated their work, showing equipment status and outstanding tasks.',
        },
        logs: {
          title: 'Daily consoles and logs',
          body: 'Review of scheduled daily tasks, work in progress, and records of equipment intake, maintenance and release.',
        },
        inventory: {
          title: 'Multi-location warehouses',
          body: 'Management of parts, spare components and tools across different warehouses, recording materials issued to maintenance jobs and requesting stock from other locations when unavailable locally.',
        },
        costs: {
          title: 'Costing and invoicing',
          body: 'Tracking and calculating costs for materials issued from inventory, time spent, labor and services performed for maintenance invoicing.',
        },
        status: {
          title: 'Contribution and scope',
          body: 'I initiated development and advanced it to approximately 90%. Subsequent completion and deployment are unconfirmed.',
        },
      },
      peopleflow: {
        employees: {
          title: 'Employee administration',
          body: 'Centralized employee records, individual profiles and employment arrangements, with information needed to manage attendance and compensation.',
        },
        attendance: {
          title: 'Attendance and clock-in modes',
          body: 'Three attendance configurations: one punch to record presence without calculating hours; two punches for arrival and departure; four punches for arrival, lunch departure, lunch return and final departure.',
        },
        payroll: {
          title: 'Payroll calculation',
          body: 'Compensation calculations based on fixed salaries or hours worked, according to employment arrangements, including statutory deductions and contributions such as ISR and TSS.',
        },
        overview: {
          title: 'Payroll dashboard and payment projections',
          body: 'A consolidated employee table showing biweekly salary calculations and accrued earnings to date based on hours worked.',
        },
        payslips: {
          title: 'Payslips and payment history',
          body: 'Generation of individual payslips available through employee profiles, with access to payment and earnings history.',
        },
        leave: {
          title: 'Leave requests and approvals',
          body: 'A module for requesting leave on specific dates and tracking request status, including approval or rejection.',
        },
      },
      biddrive: {
        admin: {
          title: 'Centralized administration panel',
          body: 'Management of multiple businesses, their vehicle catalogs and products offered for auction, and the auctions associated with each business.',
        },
        business: {
          title: 'Individual business portals',
          body: 'Each business had its own web page generated by the platform, allowing visitors to browse its products and active auctions.',
        },
        public: {
          title: 'Public browsing and countdowns',
          body: 'Visitors could browse auction vehicles and see the remaining time without registering to bid.',
        },
        bidding: {
          title: 'Real-time bidding',
          body: 'Registered participants could enter a bid amount through the auction interface, monitor the remaining time and see live bids. Socket-based communication enabled real-time bid updates.',
        },
        giveaway: {
          title: 'Giveaways (not activated)',
          body: 'The platform also contemplated a giveaway module, which was never put into operation. The auction module was the operational part of the project.',
        },
        architecture: {
          title: 'Web architecture',
          body: 'Quasar and Vue frontend, Node.js and Express backend services, Socket.IO real-time communication and Git version control.',
        },
      },
      solnorix: {
        admin: {
          title: 'Centralized administration',
          body: 'Organizes companies, users, permissions and access to business systems from a shared administrative environment.',
        },
        modules: {
          title: 'Business systems',
          body: 'Integrates specialized solutions such as water distribution and loan management, separated by functional domain.',
        },
        architecture: {
          title: 'Modular architecture and monorepo',
          body: 'A pnpm and Turborepo monorepo with Vue and Quasar frontends, a NestJS API, PostgreSQL and Prisma. Client applications consume shared services and use real-time communication.',
        },
        storage: {
          title: 'Storage service',
          body: 'Solnorix Storage is a separate service under development using NestJS, MongoDB, Mongoose and Sharp, designed to manage project files and images.',
        },
        infra: {
          title: 'Infrastructure and security',
          body: 'Git and GitHub version control, deployment environments, JWT authentication, web push notifications and S3-compatible storage integration.',
        },
      },
      medicalcalendar: {
        admin: {
          title: 'Administration panel and medical management',
          body: 'Monitor registered doctors, patients, appointments and platform activity, review which patients are associated with each doctor, and manage support and general operations.',
        },
        doctor: {
          title: 'Doctor workspace',
          body: 'Professionals can review their patients, view and respond to appointment requests, and access their schedules and relevant clinical information.',
        },
        calendar: {
          title: 'Medical calendar and appointments',
          body: 'Organize appointments by date and time, review availability and track scheduled consultations through the professional calendar.',
        },
        patient: {
          title: 'Patient web application',
          body: 'Patients can browse doctors, request appointments, review their bookings and access online consultations.',
        },
        telemedicine: {
          title: 'Video consultations',
          body: 'Enables direct communication between doctors and patients through video calls for remote consultations within the platform.',
        },
        records: {
          title: 'Patient records',
          body: "Doctors can access their patients' medical records, review recorded details and medical history, and consult information related to patient care.",
        },
      },
      homeassist: {
        admin: {
          title: 'Web management panel',
          body: 'An administrative interface for organizing and reviewing information about domestic service providers and people seeking household help, facilitating platform management and support.',
        },
        search: {
          title: 'Domestic worker search',
          body: 'Browse people available for paid household work and review their service conditions and information before hiring.',
        },
        conditions: {
          title: 'Service conditions',
          body: 'Organize information about live-in or non-live-in arrangements, number of days, availability and agreed compensation for domestic services.',
        },
        scope: {
          title: 'Scope and technology',
          body: 'The work focused on the web panel using BootstrapVue and Vue for the interface, Node.js and Socket.IO for system functionality. No additional applications are presented as developed. The database engine remains to be confirmed.',
        },
      },
      aquamanager: {
        admin: {
          title: 'Administration panel and business oversight',
          body: 'Owners and administrators can monitor operations, registered customers, requests, sales, payments, debts, routes, container movements and reports. The panel centralizes management and user support.',
        },
        clients: {
          title: 'Customers and requests',
          body: 'Customer registration, locations, contact details and reseller classification. Water requests, status tracking and order history.',
        },
        routes: {
          title: 'Dispatch and delivery routes',
          body: 'Assign requests to routes, coordinate dispatch, track partial or completed deliveries and review productivity by route and date.',
        },
        sales: {
          title: 'Sales and invoicing',
          body: 'Record direct sales and deliveries, cash payments, credit sales, use of available customer funds and change calculations. Generate invoices and review sales history.',
        },
        containers: {
          title: 'Automated container tracking',
          body: 'Record initial inventory, outgoing containers, returns and collections. Track containers held by the business and customers, container conditions and inventory discrepancies with chronological traceability.',
        },
        finance: {
          title: 'Payments, funds and receivables',
          body: 'Record full or partial payments, apply payments to outstanding balances, manage customer credits and funds for future purchases, and review customer balances and financial activity.',
        },
        cash: {
          title: 'Cash management, reports and contracts',
          body: 'Cash register opening and operational transactions, sales, payment, expense, route and container reports, PDF and Excel exports, and contract lifecycle management.',
        },
        customer: {
          title: 'Customer application (PWA)',
          body: 'Identification and PIN access, water requests, status and commercial information, reseller-specific features and access from mobile devices.',
        },
        architecture: {
          title: 'Architecture and persistence',
          body: 'Vue and Quasar frontend, modular NestJS and TypeScript API, PostgreSQL and Prisma relational persistence, SQL migrations, and development and deployment tooling.',
        },
      },
      creditflow: {
        clients: {
          title: 'Customers and financial profiles',
          body: 'Register customers and review their loans, debts, payments and transaction history to understand their financial position.',
        },
        requests: {
          title: 'Loan applications and origination',
          body: 'Manage applications, review information, process requests and register loans according to configured plans and conditions.',
        },
        installments: {
          title: 'Plans, interest and installments',
          body: 'Configure plans and payment frequencies, organize installment schedules and review principal, interest, due dates and outstanding balances according to loan terms.',
        },
        payments: {
          title: 'Payments and receipts',
          body: 'Record full or partial payments, payment methods, allocation to obligations and advance payments under configured policies, with payment receipts.',
        },
        arrears: {
          title: 'Late fees and portfolio recovery',
          body: 'Configure late fee rules, record overdue charges, track overdue installments, collections and recoveries through operational histories.',
        },
        admin: {
          title: 'Administration panel and financial oversight',
          body: 'Dashboard for owners and administrators covering customers, applications, loans, installments, collections, late fees, contracts and balances. It supports oversight of collectors, routes and outcomes, employee, role, permission and payment policy configuration, and operational support.',
        },
        architecture: {
          title: 'Architecture and real-time communication',
          body: 'Vue and Quasar administration panel, NestJS and TypeScript API, PostgreSQL persistence with Prisma and SQL migrations. Leaflet displays locations and collection routes, while Socket.IO supports real-time information updates.',
        },
        amortization: {
          title: 'Customer amortization schedule',
          body: 'Organize the amortization schedule with installments, principal, interest and remaining balance. As payments and collections are recorded, the tracking of obligations is updated to provide customers with information about their loan.',
        },
        routes: {
          title: 'Collection routes and geolocation',
          body: 'Organize customers by routes and geographic locations using maps. Collectors can progress from one route to another as collections are completed, review pending visits and record their outcomes.',
        },
        collector: {
          title: 'Collector workspace',
          body: 'A dedicated area within the administration panel for reviewing assigned customers, debts, pending and overdue installments, collecting payments and recording partial payments. Administrators can monitor route progress and recorded collections.',
        },
      },
      icpstudio: {
        songs: {
          title: 'Worship songs and Bible library',
          body: 'Organize songs and lyrics, search and select Bible passages, and prepare content for projection during services.',
        },
        media: {
          title: 'Multimedia resources',
          body: 'Manage images, videos and documents for presentations using local resources without requiring internet connectivity.',
        },
        live: {
          title: 'Live service and multiple displays',
          body: 'Prepare service playlists, select resources and control live presentations through an operator interface separate from the projection display.',
        },
        remote: {
          title: 'Mobile remote control',
          body: 'Connect over the local network using a QR code to control presentations from a compatible mobile device.',
        },
        calendar: {
          title: 'Calendar and activities',
          body: 'Organize activities through a calendar, track pending, completed or canceled events, and prepare activities for presentation.',
        },
        tools: {
          title: 'Bible games and tools',
          body: 'Interactive resources for church activities, including Bible games and tools such as a spinning wheel.',
        },
        architecture: {
          title: 'Desktop architecture',
          body: 'A desktop application built with Vue 3, Quasar, TypeScript, Electron, Pinia and Vite. It uses local resources without requiring a backend API or external database.',
        },
      },
      farmaplus: {
        admin: {
          title: 'Centralized administration panel',
          body: 'Manage multiple pharmacies and review their operations from a single environment. The platform covers the global and pharmacy-specific product catalogs, product categories, inventory, incoming orders, collections, advertisements and promotions, as well as sales and operational reports.',
        },
        commerce: {
          title: 'E-commerce and in-store sales',
          body: 'The web storefront allows customers to select a pharmacy, browse categories and products, search for items, review product details, choose quantities, add items to a cart and place an order. The system also supports purchases made directly at pharmacy locations, including payment and order fulfillment.',
        },
        customer: {
          title: 'Customer mobile application',
          body: 'Customers can browse available pharmacies, select a location, search and filter products by category, view promotional banners and product details, manage their cart and complete checkout. They can also review order status and follow delivery progress.',
        },
        payments: {
          title: 'Payments and collections',
          body: 'The commerce workflow covers digital payments through Stripe and PayPal, as well as direct payment at a pharmacy. The administration panel centralizes payment and transaction information associated with orders for monitoring and reporting.',
        },
        delivery: {
          title: 'Courier mobile application',
          body: 'The delivery application allows couriers to review assigned orders, identify the pickup pharmacy and customer destination, view delivery routes and update dispatch progress until the delivery is completed.',
        },
        workflow: {
          title: 'End-to-end operational workflow',
          body: 'The process connects pharmacy and product selection with order creation, payment, receipt of the order in the administration panel, preparation and dispatch. Orders can be fulfilled through home delivery or pharmacy pickup. The visuals and sample data are illustrative and do not represent original enterprise assets or actual business metrics.',
        },
      },
      serviceconnect: {
        admin: {
          title: 'Centralized administration panel',
          body: 'Owners and administrators can monitor registered customers, professionals and technicians, categories, requests, assignments, job statuses and commercial activity, including payments where applicable. It centralizes coordination, service tracking and support for customers and technicians.',
        },
        customer: {
          title: 'Customer mobile application',
          body: 'A customer-facing channel for browsing available services, submitting requests with details of customer needs, reviewing the assigned technician and following the job through completion. It facilitates communication of service needs and access to previous requests.',
        },
        technician: {
          title: 'Technician mobile application',
          body: 'An operational tool for reviewing assigned requests, accessing service details and customer needs, organizing visits and updating the status of each intervention. It centralizes the information needed to manage pending and completed jobs.',
        },
        workflow: {
          title: 'End-to-end service workflow',
          body: 'A request originates in the customer application, is received and coordinated through the administration panel, and is routed to the appropriate technician. The technician manages the intervention and reports progress so that customers and administrators can review service status. The images are an illustrative reconstruction of the system.',
        },
      },
      beautybooking: {
        admin: {
          title: 'Administration panel and businesses',
          body: 'Centralizes barbershops, salons, nail studios and spas, professionals, registered customers, services, schedules, queues and appointments. It supports activity monitoring, payments and penalties where applicable, availability management and support for businesses and customers.',
        },
        discovery: {
          title: 'Location-based discovery',
          body: 'Customers can find establishments near their location, compare options, review services and opening hours, and select a business or professional.',
        },
        profiles: {
          title: 'Profiles, galleries and ratings',
          body: 'Profiles display business or professional information, posts, galleries of completed work and star ratings to help customers make informed choices before booking.',
        },
        queue: {
          title: 'Real-time queue management',
          body: 'Before joining a queue, customers can see how many people are waiting. The queue updates as services progress, allowing customers to follow their position without remaining at the establishment.',
        },
        appointments: {
          title: 'Scheduled appointments',
          body: 'Professionals who work by appointment rather than walk-in queues configure schedules and available slots. Customers select from the appointments made available by the provider.',
        },
        notifications: {
          title: 'Notifications and reminders',
          body: 'The application notifies customers when their turn is approaching, with a reminder approximately thirty minutes beforehand so they can travel to the establishment.',
        },
        cancellations: {
          title: 'Active queue positions, cancellations and penalties',
          body: "Customers cannot hold simultaneous queue positions at different establishments: they must cancel the active position before requesting another. If the permitted cancellation window expires without cancellation, the platform's applicable penalty is charged.",
        },
        realtime: {
          title: 'Real-time communication',
          body: 'Socket.IO keeps queue progress and status changes synchronized between business operations and the customer application.',
        },
      },
      foodapp: {
        admin: {
          title: 'React administration panel',
          body: 'Owners and administrators can monitor registered customer counts, couriers and service providers, registered restaurants, orders, delivery statuses and customer payments. It centralizes commercial management, revenue monitoring and user support.',
        },
        customer: {
          title: 'Customer application',
          body: 'Customers can browse the restaurant and its food offerings, explore the menu, select products and place orders for home delivery.',
        },
        ordering: {
          title: 'Ordering workflow',
          body: 'Customers select food items, organize their order and provide delivery information. The workflow connects purchasing with order preparation and dispatch.',
        },
        delivery: {
          title: 'Courier application',
          body: 'Couriers can manage orders for delivery, review the information needed to pick them up and deliver them to customers, and communicate delivery progress.',
        },
        workflow: {
          title: 'Delivery workflow and restaurant adaptability',
          body: 'Orders move from food selection through preparation, pickup and home delivery. Although originally developed for a pizzeria, the workflow is applicable to other food businesses.',
        },
      },
    },
    projectDetails: {
      rentaccess:
        'A residential management system focused on apartment rentals and tenant administration. It centralized unit information, monthly payments, notified visitors and scheduled residential activities, connecting management, residents and lobby staff.',
      surgilearn:
        'A professional education platform I contributed to, developed for a school of surgeons in Puerto Rico. It integrated an administration panel, web portal and mobile application to sell courses and workshops, coordinate educational activities and manage certifications.',
      aeromaintain:
        'A maintenance management system primarily intended for aviation equipment and engines, adaptable to vehicles, generators and other mechanical equipment. I started its development and advanced it to approximately 90% during my involvement; its final status after my departure is unknown.',
      peopleflow:
        'An employee management system I worked on, designed to centralize employee records, attendance tracking, payroll calculations and leave requests. It supported accrued compensation tracking and individual payslip generation.',
      biddrive:
        'A vehicle auction web platform I contributed to. It centralized management of multiple businesses and provided each with its own public auction page. The auction module was operational; giveaways were within the scope but were never put into operation.',
      solnorix:
        'A multi-purpose business platform under development that centralizes company administration and specialized business systems through a shared modular architecture. It integrates an administration panel, an API and customer applications; Aqua and the loans system are examples of business solutions within the ecosystem.',
      homeassist:
        'A web platform project connecting people seeking paid household help with people offering domestic services. The work focused on the search and management web panel; HomeAssist is a fictional portfolio identity.',
      beautybooking:
        "A management and booking platform for beauty and personal care businesses, connecting an administration panel for establishments and professionals with a customer mobile application. Customers can find nearby businesses, explore profiles and book real-time queue positions or scheduled appointments according to each provider's service model.",
      medicalcalendar:
        'A medical management and telemedicine platform with an administration panel for doctors and patients, professional workspaces and patient web applications. It integrates appointment booking, calendars, patient records and video consultations.',
      foodapp:
        'A food delivery ordering system originally developed for a pizzeria and adaptable to other restaurants. It integrates a React administration panel and two mobile applications: one for customers and one for couriers. It connects food selection, orders, commercial management and home delivery.',
      farmaplus:
        'An integrated platform for a pharmacy network, consisting of four connected components: a centralized administration panel, a web e-commerce storefront, a customer mobile app and a separate courier mobile app. The system integrates online and in-store purchases, order preparation, payments, home delivery and pharmacy pickup. FarmaPlus is the fictional identity used for an independent visual reconstruction of the project.',
      aquamanager:
        'An integrated management system for water purification plants and distribution businesses. It connects an administration panel, customer application and API to centralize commercial, logistics and financial operations, with automated tracking of water container movements.',
      creditflow:
        'An administration system for the loan lifecycle, from application and review to disbursement, installment tracking, collections and closure. It centralizes customer financial information, outstanding obligations and portfolio recovery rules.',
      serviceconnect:
        'An integrated technical service management platform connecting three components: a centralized administration panel, a customer mobile application and a separate technician mobile application. It is designed to organize assistance requests, coordinate service delivery and facilitate job tracking from submission to completion.',
      icpstudio:
        'A desktop application for churches and multimedia teams, designed to organize and project content during services, meetings and activities without relying on internet access. It separates operator control from projection output and combines presentation and planning tools in a single environment.',
    },
    title: 'Featured',
    titleAccent: 'Projects',
    subtitle: 'Explore selected business systems, mobile applications and desktop software.',
    previous: 'Previous projects',
    next: 'Next projects',
    carousel: 'Featured project cards',
    previewPending: 'Preview unavailable',
    restrictedPreviewTitle: 'Visual content withheld',
    restrictedPreviewText:
      'System images are not displayed out of respect for confidentiality and ownership rights. Only authorized material will be published.',
    restrictedPreviewShort: 'Images withheld to respect confidentiality and ownership rights.',
    demoTag: 'Showcase',
    demoSoon: 'Demo coming soon',
    categories: {
      propertyManagement: 'Property management',
      medicalEducation: 'Medical education',
      maintenance: 'Technical maintenance',
      hr: 'Human resources & payroll',
      auctions: 'Live auctions',
      platform: 'Business platform',
      beauty: 'Beauty & personal care',
      healthcare: 'Healthcare',
      food: 'Food services',
      pharmacy: 'Pharmacy',
      water: 'Water distribution',
      finance: 'Finance',
      logistics: 'Logistics',
      services: 'Services',
      desktop: 'Desktop',
    },
    items: {
      rentaccess: {
        title: 'RentAccess',
        description:
          'Apartment rental management, monthly payments, residents and authorized visitors.',
      },
      surgilearn: {
        title: 'SurgiLearn',
        description:
          'Professional education platform for surgeons in Puerto Rico: courses, workshops and certifications.',
      },
      aeromaintain: {
        title: 'AeroMaintain',
        description: 'Mechanical maintenance management, work orders, warehouses and costs.',
      },
      peopleflow: {
        title: 'PeopleFlow HR',
        description: 'Employee administration, attendance, payroll and leave requests.',
      },
      biddrive: {
        title: 'BidDrive',
        description: 'Multi-business vehicle auctions with real-time bids and countdown timers.',
      },
      solnorix: {
        title: 'Solnorix',
        description:
          'Modular business ecosystem with centralized administration, an API and shared services.',
      },
      homeassist: {
        title: 'HomeAssist — Domestic Services',
        description: 'Search and management of paid domestic services.',
      },
      beautybooking: {
        title: 'Beauty Booking',
        description:
          'Barbershops, salons, spas and nail studios: live queues and location-based appointments.',
      },
      medicalcalendar: {
        title: 'Medical Calendar',
        description: 'Medical panel, appointments, patient records and video consultations.',
      },
      foodapp: {
        title: 'Food Ordering Systems',
        description: 'React administration panel, customer orders and courier application.',
      },
      farmaplus: {
        title: 'Pharmacy System',
        description: 'Pharmacy network: admin panel, web store, customer and courier apps.',
      },
      aquamanager: {
        title: 'Water Distribution',
        description: 'Sales, container tracking, routes, invoicing and accounts receivable.',
      },
      creditflow: {
        title: 'Loans System',
        description: 'Loan applications, installments, payments, late fees and collections.',
      },
      serviceconnect: {
        title: 'Service App',
        description:
          'Technical service management: administration panel, customer app and technician app.',
      },
      icpstudio: {
        title: 'ICP Studio',
        description: 'Offline multimedia presentation, Bible, worship songs and remote control.',
      },
    },
  },
  skills: {
    selfAssessed: 'Self-assessed proficiency',
    versionControl: 'Version control',
    management: 'Project management',
    integrations: 'Payments & integrations',
    subtitle:
      'Technologies I have worked with, explored through projects or am currently learning.',
    frontend: 'Frontend',
    backend: 'Backend',
    database: 'Databases',
    mobile: 'Mobile & desktop',
    infra: 'Tools & infrastructure',
    learning: 'Currently learning',
    explored: 'Other technologies explored',
    note: 'Percentages represent self-assessed proficiency, not certification or years of experience.',
  },
  about: {
    heading: 'From business needs to software solutions',
    letterLabel: 'Professional introduction',
    salutation: 'Hello, and thank you for visiting my portfolio.',
    lifecycle:
      'My experience includes requirements analysis and participation throughout the software development life cycle, from understanding the problem and defining what a system needs to accomplish to its development, validation and ongoing evolution. I approach each stage with an awareness of how it affects the final product and the people who use it.',
    closing:
      'I aim to contribute to teams that value practical solutions, clear communication and meaningful results. I welcome opportunities to discuss how my experience can support your next project.',
    lifecycleTitle: 'Software development life cycle',
    stages: {
      requirements: 'Requirements analysis',
      planning: 'Planning',
      design: 'System design',
      implementation: 'Development',
      validation: 'Validation',
      evolution: 'Delivery & evolution',
    },
    bio: "I'm Osiris Soler, a software developer based in the Dominican Republic. I have contributed to more than 30 business systems and application projects, including more than 20 mobile app projects.",
    approach:
      'I enjoy understanding real business needs and turning them into practical digital solutions, while continuously improving my technical skills.',
    experience:
      'My background includes work on pharmacy management, lending systems, water distribution, delivery platforms and service applications. These projects have given me insight into how software supports different business operations.',
    development:
      'I am currently expanding my knowledge of backend development, databases, cloud infrastructure, automation and software architecture. I value learning through hands-on practice and evaluating new tools against real needs.',
    location: 'Dominican Republic',
    projectCount: '30+ projects contributed to',
    domainsTitle: 'Business domains',
    collaboration: 'Collaboration',
    collaborationText: 'Understanding requirements and working toward shared goals.',
    domains: {
      pharmacy: 'Pharmacy',
      finance: 'Finance',
      water: 'Water distribution',
      delivery: 'Delivery & logistics',
      services: 'Services',
    },
    confidentiality:
      "Some enterprise projects cannot be shared publicly. Independent visual reconstructions in this portfolio are illustrative and do not contain former employers' confidential assets or data.",
    business: 'Business-oriented solutions',
    businessText: 'Focus on real operational needs.',
    quality: 'Software design',
    qualityText: 'Clear interfaces and maintainable solutions.',
    growth: 'Continuous learning',
    growthText: 'Improving my skills through practice.',
  },
  contact: {
    dismissInvite: 'Dismiss project invitation',
    projectTitle: 'Have an idea? Let’s make it happen.',
    projectDescription:
      'Tell me what you need to build. Let’s discuss your project and possible solutions.',
    startProject: 'Start a project',
    projectSubject: 'New project inquiry',
    projectMessage: 'Hello Osiris, I would like to discuss a software project with you.',
    whatsapp: 'Chat on WhatsApp',
    whatsappPending: 'WhatsApp number pending',
    whatsappMessage: 'Hello Osiris, I saw your portfolio and would like to connect.',
    linkedinProfile: 'Professional profile',
    writeMessage: 'Write a message',
    name: 'Your name',
    replyEmail: 'Your email',
    subject: 'Subject',
    message: 'Message',
    mailNote:
      'This opens your email app with the message prepared. You can review and send it there.',
    openMail: 'Open email app',
    required: 'Required field',
    invalidEmail: 'Enter a valid email address',
    cvUnavailable: 'This document is not available yet.',
    documentsTitle: 'Professional documents',
    documentsLanguage: 'Documents match the current portfolio language.',
    resume: 'Resume / CV',
    coverLetter: 'Cover letter',
    downloadDocument: 'Download PDF',
    soon: 'Coming soon',
    heading: "Let's work together",
    description:
      'Have a project or a professional opportunity? Explore my GitHub profile and connect with me.',
    email: 'Email',
    cv: 'Download documents',
    pending: 'You can contact me by email or WhatsApp.',
    top: 'Back to top',
  },
  notFound: {
    message: 'Page not found.',
    home: 'Back to home',
  },
};
