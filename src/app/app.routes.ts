import { Routes } from '@angular/router';

/**
 * Every page is lazy-loaded. The page templates are the site's own Elementor
 * markup copied verbatim — 100–200 KB each — so bundling them all up front
 * would push the initial download past 1 MB. Lazy routes keep the initial
 * bundle to the app shell and fetch a page's markup only when it is visited.
 */
export const routes: Routes = [
  // The site root redirects to /home so the home page has an explicit URL.
  { path: '', redirectTo: 'home', pathMatch: 'full' },
  {
    path: 'home',
    title: 'Home Page - Responscity',
    loadComponent: () => import('./pages/home/home').then((m) => m.Home),
  },
  {
    // Must precede the bare `solutions` route so the two-segment URL wins.
    path: 'solutions/e_governance',
    title: 'e-Governance Solutions - Responscity',
    loadComponent: () => import('./pages/e-governance/e-governance').then((m) => m.EGovernance),
  },
  {
    path: 'solutions/disaster_management',
    title: 'Disaster Management - Responscity',
    loadComponent: () =>
      import('./pages/solutions-disaster-management/solutions-disaster-management').then(
        (m) => m.SolutionsDisasterManagement,
      ),
  },
  {
    path: 'solutions',
    title: 'Solutions - Responscity',
    loadComponent: () => import('./pages/solutions/solutions').then((m) => m.Solutions),
  },
  {
    path: 'contact',
    title: 'Contact - Responscity',
    loadComponent: () => import('./pages/contact/contact').then((m) => m.Contact),
  },
  {
    // Path kept from the live site — Services in the Solutions mega-menu links
    // to this slug.
    path: 'industries__trashed/citizen_connect_mobile',
    title: 'Citizen Connect Mobile App - Responscity',
    loadComponent: () =>
      import('./pages/citizen-connect-mobile/citizen-connect-mobile').then(
        (m) => m.CitizenConnectMobile,
      ),
  },
  {
    // Path kept from the live site — Services in the Solutions mega-menu links
    // to this slug.
    path: 'industries__trashed/citizen_connect_portal',
    title: 'Citizen Connect Web Portal - Responscity',
    loadComponent: () =>
      import('./pages/citizen-connect-portal/citizen-connect-portal').then(
        (m) => m.CitizenConnectPortal,
      ),
  },
  {
    // Path kept from the live site — the Solutions page's "Automation" card and
    // the Solutions menu both link to this slug.
    path: 'industries__trashed/disaster_management',
    title: 'Disaster Management - Responscity',
    loadComponent: () =>
      import('./pages/disaster-management/disaster-management').then((m) => m.DisasterManagement),
  },
  {
    // Path kept from the live site — the Solutions page's "Gaining Efficiency"
    // card and the Solutions mega-menu both link to this slug.
    path: 'citizen_connect',
    title: 'Citizen Connect Mobile App - Responscity',
    loadComponent: () =>
      import('./pages/citizen-connect/citizen-connect').then((m) => m.CitizenConnect),
  },
  {
    // Blog post 3595 — the Latest Insight card on home. Slug kept from the demo
    // post it replaced; every link on the site uses it.
    path: 'how-chat-gpt-is-revolutionizing-the-way-we-find-information',
    title: 'Why Every City Needs an IoT-Based Flood Management System - Responscity',
    loadComponent: () =>
      import('./pages/flood-management-post/flood-management-post').then(
        (m) => m.FloodManagementPost,
      ),
  },
  {
    // Case studies linked from Industry Focus in the Solutions mega-menu.
    path: 'disaster_management',
    title: 'Disaster Management System - Responscity',
    loadComponent: () =>
      import('./pages/disaster-management-post/disaster-management-post').then(
        (m) => m.DisasterManagementPost,
      ),
  },
  {
    path: 'dhi',
    title: 'Digital House Identification - Responscity',
    loadComponent: () => import('./pages/dhi/dhi').then((m) => m.Dhi),
  },
  {
    path: 'about',
    title: 'About - Responscity',
    loadComponent: () => import('./pages/about/about').then((m) => m.About),
  },
  {
    path: 'blog',
    title: 'Blog - Responscity',
    loadComponent: () => import('./pages/blog/blog').then((m) => m.Blog),
  },
  {
    path: 'case-studies',
    title: 'Case studies - Responscity',
    loadComponent: () => import('./pages/case-studies/case-studies').then((m) => m.CaseStudies),
  },
  {
    // Slug kept from the original demo post; every link on the site uses it.
    path: 'how-startups-are-cutting-cloud-costs-renegotiating-deals-with-service-providers',
    title: 'How Digital House Identification (DHI) is Transforming Urban Governance - Responscity',
    loadComponent: () => import('./pages/dhi-post/dhi-post').then((m) => m.DhiPost),
  },
  {
    path: 'partnerships',
    title: 'Partners & Certifications - Responscity',
    loadComponent: () => import('./pages/partnerships/partnerships').then((m) => m.Partnerships),
  },
  {
    path: 'reviews-awards',
    title: 'Partners & Clients - Responscity',
    loadComponent: () => import('./pages/reviews-awards/reviews-awards').then((m) => m.ReviewsAwards),
  },
  {
    path: 'careers',
    title: 'Careers - Responscity',
    loadComponent: () => import('./pages/careers/careers').then((m) => m.Careers),
  },
  {
    path: 'team',
    title: 'Team - Responscity',
    loadComponent: () => import('./pages/team/team').then((m) => m.Team),
  },
  {
    path: 'why-us',
    title: 'Why us - Responscity',
    loadComponent: () => import('./pages/why-us/why-us').then((m) => m.WhyUs),
  },
  {
    path: 'faq',
    title: 'FAQ - Responscity',
    loadComponent: () => import('./pages/faq/faq').then((m) => m.Faq),
  },
  { path: '**', redirectTo: 'home' },
];
