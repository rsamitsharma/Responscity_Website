import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { Reveal } from '../../shared/reveal';

/** Line icons (stroke paths on a 24×24 grid) used by both the modules and the app features. */
const USERS = [
  'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2',
  'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
  'M23 21v-2a4 4 0 0 0-3-3.87',
  'M16 3.13a4 4 0 0 1 0 7.75',
];

const CALENDAR = [
  'M8 2v4',
  'M16 2v4',
  'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  'M3 10h18',
  'M8 14h.01',
  'M12 14h.01',
  'M16 14h.01',
  'M8 18h.01',
  'M12 18h.01',
];

const WALLET = [
  'M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1',
  'M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4',
];

// Martial arts academy service page: Spartan, the system built for a Kudo and MMA academy with
// centres in several cities, and its staff app. Content taken from the live system and the app
// (December 2026). The client is not named; no student, parent or coach details are shown, and
// the app screens have them painted out.
@Component({
  selector: 'app-martial-arts',
  templateUrl: './martial-arts.html',
  styleUrl: './martial-arts.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, Reveal],
})
export class MartialArts extends ElementorPage {
  protected readonly themeId = 'solutions/martial-arts';

  /** A student's way through the academy. `steps` are the records each stage creates. */
  protected readonly stages = [
    {
      title: 'Enquiry',
      text:
        'A walk-in or a parent fills in the enquiry form: age, height and weight, experience, preferred batch and ' +
        'days, and any medical condition. A counsellor follows it up.',
      steps: ['Enquiry form', 'Counsellor', 'Enquiry report'],
    },
    {
      title: 'Admission',
      text:
        'The student’s profile holds their photo, their own and an emergency number, both parents, documents and ' +
        'fitness details, their centre and their current belt.',
      steps: ['Profile', 'Parents', 'Documents', 'Belt'],
    },
    {
      title: 'Package & fees',
      text:
        'The front desk picks a package, applies any discount and takes the fee in cash, by UPI QR or by card. ' +
        'A receipt is issued straight away.',
      steps: ['Package', 'Payment', 'Receipt', 'Wallet'],
    },
    {
      title: 'Classes',
      text:
        'The student joins a batch with a set capacity, its coaches and its days of the week, and the class ' +
        'appears on the centre’s schedule.',
      steps: ['Batch', 'Coaches', 'Schedule'],
    },
    {
      title: 'Attendance',
      text:
        'Students check in at a face scanner, or the coach marks the class by hand, and the day’s present, absent ' +
        'and pending counts update as they arrive.',
      steps: ['Face scan', 'Manual', 'Attendance %'],
    },
    {
      title: 'Progress',
      text:
        'Every quarter, coaches score each student on technique, fitness and conduct. Belts move up the grading ' +
        'ladder, and students sign up for events.',
      steps: ['Evaluation', 'Belt', 'Events'],
    },
  ];

  /** The system's modules. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly modules = [
    {
      title: 'Centres, Regions & Access',
      text:
        'Centres grouped by region and area, viewed one at a time or all together. Super admins, admins, coaches ' +
        'and students each see the pages their role allows, and everyone signs in with a mobile number and a ' +
        'one-time password.',
      icon: ['M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0z', 'M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6z'],
    },
    {
      title: 'Enquiries',
      text:
        'A public enquiry form for walk-ins and parents, with experience, preferred batch and days, medical ' +
        'conditions, source, reference and counsellor, plus an enquiry list and a report by date.',
      icon: [
        'M9 2h6v4H9z',
        'M15 4h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3',
        'M12 11h4',
        'M12 16h4',
        'M8 11h.01',
        'M8 16h.01',
      ],
    },
    {
      title: 'Students & Parents',
      text:
        'Admission in three steps, parents and emergency contacts, and one profile with the student’s packages, ' +
        'payments, attendance calendar, documents and progress.',
      icon: USERS,
    },
    {
      title: 'Classes & Schedule',
      text:
        'Batches with a capacity, packages, one or more coaches, start and end dates, days of the week and a ' +
        'place on the map, shown on a day, week or month calendar.',
      icon: CALENDAR,
    },
    {
      title: 'Attendance',
      text:
        'Check-in at a face scanner or marking by hand, live present, absent and pending counts, and reports by ' +
        'centre, class, coach or student with each student’s attendance percentage.',
      icon: [
        'M3 7V5a2 2 0 0 1 2-2h2',
        'M17 3h2a2 2 0 0 1 2 2v2',
        'M21 17v2a2 2 0 0 1-2 2h-2',
        'M7 21H5a2 2 0 0 1-2-2v-2',
        'M8 14s1.5 2 4 2 4-2 4-2',
        'M9 9h.01',
        'M15 9h.01',
      ],
    },
    {
      title: 'Belts & Progress',
      text:
        'The academy’s belt ranks, from white to second-degree black, each with its own grading fee, and a ' +
        'quarterly evaluation for every student that downloads as a report.',
      icon: ['M2 9h8', 'M14 9h8', 'M2 13h8', 'M14 13h8', 'M2 9v4', 'M22 9v4', 'M10 8h4v6h-4z', 'M10.5 14 9 21', 'M13.5 14l1.5 7'],
    },
    {
      title: 'Packages & Fees',
      text:
        'Packages for the whole academy or for one area, registration fees and discounts; cash, UPI QR or card; ' +
        'receipts, invoices, a payment ledger, pending dues and a wallet for credit.',
      icon: WALLET,
    },
    {
      title: 'Coaches & Commission',
      text:
        'Coach profiles and classes, a stand-in coach for a single class, coach attendance reports, and commission ' +
        'from each centre’s revenue: to one coach, split equally, or batch by batch.',
      icon: [
        'M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76z',
        'M15 9l-6 6',
        'M9 9h.01',
        'M15 15h.01',
      ],
    },
    {
      title: 'Events',
      text:
        'Events with a type, dates, venue and city, a registration deadline and an entry fee. Students apply, and ' +
        'the entry list is drawn up by centre and class.',
      icon: [
        'M6 9H4.5a2.5 2.5 0 0 1 0-5H6',
        'M18 9h1.5a2.5 2.5 0 0 0 0-5H18',
        'M4 22h16',
        'M10 14.66V17c0 .55-.47.98-.97 1.21C7.85 18.75 7 20.24 7 22',
        'M14 14.66V17c0 .55.47.98.97 1.21C16.15 18.75 17 20.24 17 22',
        'M18 2H6v7a6 6 0 0 0 12 0V2z',
      ],
    },
    {
      title: 'Kit Shop & Orders',
      text:
        'A product list with sizes and photos, suppliers with their GST details, and kit orders placed for a ' +
        'student, each with its status.',
      icon: ['M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z', 'M3 6h18', 'M16 10a4 4 0 0 1-8 0'],
    },
  ];

  /** The grading ladder, in the colours the academy set for each belt. */
  protected readonly belts = [
    { name: 'White', color: '#ffffff' },
    { name: 'Yellow', color: '#fff100' },
    { name: 'Orange', color: '#e95e0b' },
    { name: 'Green', color: '#16c60c' },
    { name: 'Blue', color: '#0078d7' },
    { name: 'Purple', color: '#886ce4' },
    { name: 'Brown', color: '#8e562e' },
    { name: 'Silver brown', color: '#8b7355' },
    { name: 'Golden brown', color: '#b8860b' },
    { name: 'Shodan', note: 'black, 1st dan', color: '#050505' },
    { name: 'Nidan', note: 'black, 2nd dan', color: '#050505' },
  ];

  /** What the quarterly evaluation records for each student. */
  protected readonly evaluation = [
    'Attendance',
    'Height & weight',
    'BMI & body fat',
    'Cleanliness',
    'Discipline',
    'Grasping',
    'Conditioning',
    'Basics',
    'Punches',
    'Kicks',
    'Combinations',
    'Throws',
    'Falls',
    'Rolls',
    'Kata',
    'Kumite',
    'Strength',
    'Scope for improvement',
  ];

  protected readonly playStoreUrl = 'https://play.google.com/store/apps/details?id=com.responscity.spartan';
  protected readonly appStoreUrl = 'https://apps.apple.com/in/app/spartanmma/id6761417053';

  /** Screens from the Spartan app, all 366×792, with names and contact details painted out. */
  protected readonly screens = [
    {
      src: '/images/martial-arts/app-schedule.jpg',
      caption: 'Today’s classes and the week ahead',
      alt: 'The overview screen: the next class with its time and centre, then the day’s MMA and Kudo batches on a weekly schedule',
    },
    {
      src: '/images/martial-arts/app-centres.jpg',
      caption: 'One centre or all of them',
      alt: 'The centre picker: seven centres, each with a tick box, and Select All',
    },
    {
      src: '/images/martial-arts/app-classes.jpg',
      caption: 'Classes, coaches and places',
      alt: 'The classes list: each class with its coach, centre, packages, days and timings, and how many places are taken',
    },
    {
      src: '/images/martial-arts/app-menu.jpg',
      caption: 'Every module a tap away',
      alt: 'The menu: Overview, Classes, Coach, Students, Accounts, User Access, Settings, Inquiries and Events',
    },
  ];

  /** What the Spartan app does, from its App Store and Play Store listings and its screens. */
  protected readonly appFeatures = [
    {
      title: 'Mobile OTP Sign-in',
      text: 'Owners, managers and coaches sign in with their mobile number and a one-time code, with no password to remember.',
      icon: ['M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z', 'M11 18h2'],
    },
    {
      title: 'Every Centre at a Glance',
      text: 'Pick one centre, a few or all of them, and the students, coaches, classes and schedule follow the choice.',
      icon: ['M3 21h18', 'M6 21V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v16', 'M10 7h4', 'M10 11h4', 'M10 15h4'],
    },
    {
      title: 'Classes & Schedule',
      text: 'The next class and the week’s batches, each with its coach, centre, days, timings and places left.',
      icon: CALENDAR,
    },
    {
      title: 'Students & Packages',
      text: 'Student profiles and the packages each has bought, with expiry dates in view, so no renewal slips past.',
      icon: USERS,
    },
    {
      title: 'Attendance & Reports',
      text: 'Daily or monthly attendance for students and coaches, and reports that download for each centre.',
      icon: [
        'M9 2h6v4H9z',
        'M15 4h3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h3',
        'M9 14l2 2 4-4',
      ],
    },
    {
      title: 'Fees, Dues & Wallets',
      text: 'Fees taken in more than one way, with pending dues and wallet balances for students and coaches.',
      icon: WALLET,
    },
  ];

  protected readonly results = [
    'Head office sees every centre at once: students, coaches, classes and this month’s revenue, for one centre or all of them.',
    'Parents get a receipt for every payment, whether they pay in cash, by UPI or by card.',
    'Attendance takes seconds at a face scanner, and each student’s percentage is worked out for you.',
    'Every student is assessed on the same sheet, every quarter, at every centre.',
    'Coaches’ commission follows the revenue of their centre or their batch, with no spreadsheet in between.',
    'No enquiry is lost between the front desk and the coach: each one has a date, a source and a counsellor.',
  ];

  protected readonly technologies = [
    'Angular',
    'Android & iOS app',
    'Mobile OTP sign-in',
    'Face-scan attendance',
    'UPI QR payments',
    'Google Maps',
    'Excel reports',
    'Receipts & invoices',
    'Role-based access',
  ];

  protected scrollTo(target: HTMLElement): void {
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}
