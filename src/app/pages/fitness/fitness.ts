import { Component, ViewEncapsulation } from '@angular/core';
import { ElementorPage } from '../../shared/elementor-page';
import { PageHeader } from '../../shared/page-header/page-header';
import { PageFooter } from '../../shared/page-footer/page-footer';
import { CountUp } from '../../shared/count-up';
import { Reveal } from '../../shared/reveal';

// Gym & fitness club service page, built around our work for Athletica Fitness, Surat: the gym
// management system (2018, see the About page), the website at athletica.fitness, which carries
// our "Design & Developed by" credit, and the member app (package com.responscity.athleticaclient).
// The website details can be seen on the live site; the app's come from its store listings.
// The app screenshots show a demo account: names, phone number, ID and birth date are stand-ins.
@Component({
  selector: 'app-fitness',
  templateUrl: './fitness.html',
  styleUrl: './fitness.scss',
  encapsulation: ViewEncapsulation.None,
  preserveWhitespaces: true,
  imports: [PageHeader, PageFooter, CountUp, Reveal],
})
export class Fitness extends ElementorPage {
  protected readonly themeId = 'solutions/fitness';

  /** What the website gives the club. `icon` holds the stroke paths of a 24×24 line icon. */
  protected readonly modules = [
    {
      title: 'Class Catalogue',
      text:
        'Fifteen classes in three groups, sports, fitness and martial arts, from badminton, squash and swimming ' +
        'to CrossFit, Zumba, yoga, Karate and Kudo. Each has its own card, and running offers are flagged on ' +
        'the classes they apply to.',
      icon: ['M3 3h7v7H3z', 'M14 3h7v7h-7z', 'M14 14h7v7h-7z', 'M3 14h7v7H3z'],
    },
    {
      title: 'Schedules & Batches',
      text:
        'Timings for every facility, with weekdays and Sundays side by side: guided and open swimming, the gym ' +
        'floor and the courts, and age-based batches such as Kudo for under-6s and for 6 and over.',
      icon: [
        'M8 2v4',
        'M16 2v4',
        'M3 10h18',
        'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
        'M8 14h.01',
        'M12 14h.01',
        'M16 14h.01',
        'M8 18h.01',
        'M12 18h.01',
      ],
    },
    {
      title: 'Membership & Pricing',
      text:
        'Gym, swimming and MMA plans laid out side by side, from a one-day pass to a full year, each with its ' +
        'own join button.',
      icon: [
        'M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z',
        'M7 7h.01',
      ],
    },
    {
      title: 'Personal & Virtual Training',
      text:
        'One-to-one coaching at the club, and live one-to-one sessions by video call for members who train ' +
        'from home.',
      icon: ['M23 7l-7 5 7 5V7z', 'M3 5h11a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z'],
    },
    {
      title: 'Trainers, Reviews & Stories',
      text:
        'Trainer profiles with their certification and years of experience, member reviews linked to Google, ' +
        'and member stories and a blog that keep the community talking.',
      icon: [
        'M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2',
        'M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8z',
        'M23 21v-2a4 4 0 0 0-3-3.87',
        'M16 3.13a4 4 0 0 1 0 7.75',
      ],
    },
    {
      title: 'Join & Enquiry',
      text:
        'A join form, with consent to store the visitor’s details, that hands each enquiry to the trainers. The ' +
        'address, map, phone number and opening hours are on every page.',
      icon: ['M22 2L11 13', 'M22 2l-7 20-4-9-9-4 20-7z'],
    },
    {
      title: 'Search & Sharing',
      text:
        'Every page has its own title, description and preview image, written for the searches people in the ' +
        'city make, so the club reads well in search results and in links shared on social media and chat.',
      icon: ['M11 3a8 8 0 1 0 0 16 8 8 0 0 0 0-16z', 'M21 21l-4.35-4.35'],
    },
  ];

  /** A visitor’s path from first look to joining, as the site lays it out. */
  protected readonly steps = [
    'Browse the classes, sports and martial arts on offer.',
    'Check the timings and batches that fit the week.',
    'Compare the membership plans, from a day pass to a year.',
    'Send the join form, and a trainer gets in touch.',
  ];

  protected readonly playStoreUrl = 'https://play.google.com/store/apps/details?id=com.responscity.athleticaclient';
  protected readonly appStoreUrl = 'https://apps.apple.com/in/app/athletica-fitness/id6761889897';

  /** Screens from the member app, all 366×800. */
  protected readonly screens = [
    {
      src: '/images/athletica/app-login.jpg',
      caption: 'Sign in with a WhatsApp code',
      alt: 'The sign-in screen, asking for the verification code sent to the member’s phone',
    },
    {
      src: '/images/athletica/app-home.jpg',
      caption: 'Package and gym streak',
      alt: 'The home screen: the member’s current package, how much of it is used, and their gym streak',
    },
    {
      src: '/images/athletica/app-attendance.jpg',
      caption: 'Attendance calendar',
      alt: 'The attendance screen: a calendar of the month’s visits and an activity log',
    },
    {
      src: '/images/athletica/app-profile.jpg',
      caption: 'Profile and packages',
      alt: 'The profile screen: the member’s details and a My Packages button',
    },
  ];

  /** What the member app does, from its Play Store and App Store listings. */
  protected readonly appFeatures = [
    {
      title: 'WhatsApp Sign-in',
      text: 'Members sign in with their phone number and a one-time code sent on WhatsApp, with no password to remember.',
      icon: [
        'M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z',
      ],
    },
    {
      title: 'Membership & Packages',
      text: 'The current package with its validity, usage and remaining sessions, and every package bought before it.',
      icon: ['M3 4h18a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z', 'M1 10h22'],
    },
    {
      title: 'Attendance & Streaks',
      text: 'A calendar of every visit, a gym streak and weekly goals that keep members coming back.',
      icon: [
        'M8 2v4',
        'M16 2v4',
        'M3 10h18',
        'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
        'M9 16l2 2 4-4',
      ],
    },
    {
      title: 'Class Booking',
      text: 'Members see the spots left and the price, pay from their wallet, and change or cancel a booking, with refunds handled.',
      icon: ['M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20z', 'M12 6v6l4 2'],
    },
    {
      title: 'Events & Leaderboards',
      text:
        'Members register for club events and follow a countdown and the leaderboard. Staff set fees, spot limits ' +
        'and scoring, approve registrations, record payments and enter scores.',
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
      title: 'Fitness Data & Reminders',
      text: 'InBody results with body metrics and progress over time, ready to download, plus reminders and notifications.',
      icon: ['M22 12h-4l-3 9L9 3l-3 9H2'],
    },
  ];

  // Counted from the live site, athletica.fitness, and the app (December 2026).
  protected readonly stats = [
    { value: '15', label: 'Classes, from swimming and badminton to CrossFit and Kudo' },
    { value: '3', label: 'Membership plans, from a one-day pass to a full year' },
    { value: '12', label: 'Pages, from classes and schedules to reviews and the blog' },
    { value: '2', label: 'App platforms for members and staff: Android and iOS' },
  ];

  protected readonly results = [
    'Every class, timing and plan in one place, so members know what to expect before they visit.',
    'Enquiries go straight from the join form to the trainers.',
    'Members check their package, attendance and progress in the app, without asking at the desk.',
    'Staff run events, registrations, payments and scores from the same app.',
    'Live video sessions bring personal training to members who can’t come in.',
    'Pages written for local search and for sharing on social media.',
  ];
}
