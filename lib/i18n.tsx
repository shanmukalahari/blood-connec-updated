'use client'

import { createContext, useContext, useEffect, useState } from 'react'

export type Lang = 'en' | 'kn' | 'hi'

const LANG_KEY = 'bc_lang_v1'

const dict = {
  en: {
    // Nav & Global
    banner: 'Community prototype for Bengaluru: sample & local demo data. In an emergency, contact a hospital or blood bank directly.',
    navHome: 'Home',
    navFindBlood: 'Find Blood',
    navPreScreening: 'Pre-Screening',
    navRequests: 'Requests',
    navTrack: 'Track Request',
    navAbout: 'About Us',
    navDashboard: 'Dashboard',
    login: 'Log in',
    logout: 'Log out',
    register: 'Register',
    notifications: 'Notifications',
    viewAllNotifications: 'View all notifications',

    // Hero & Home
    heroKicker: 'Bengaluru Voluntary Blood Network',
    heroTitle1: 'Every minute matters when',
    heroTitleAccent: 'finding safe blood.',
    heroSubtitle: 'Check verified blood bank inventory across Bengaluru, locate the nearest centre on a live map, and connect with voluntary donors in your neighbourhood.',
    ctaEmergency: 'Emergency Blood Request',
    ctaDonor: 'Become a Donor',
    sdgNote: 'Aligned with UN SDG 3 · Supports e-RaktKosh & local blood centres',
    heroCardTitle: 'Bengaluru community network',
    heroCardSub: '8 local centres · Live stock updates',

    // Live Stats
    statsUnits: 'Units across Bengaluru',
    statsVerified: 'Verified blood banks',
    statsDonors: 'Active voluntary donors',
    statsOpenReq: 'Open requests',
    statsRefreshed: 'Updated from local directory',

    // Search form
    findBloodTitle: 'Find blood near you',
    findBloodSub: 'Filter by blood group, component & Bengaluru area',
    bloodGroup: 'Blood group',
    selectBloodGroup: 'All blood groups',
    bloodComponent: 'Blood component',
    selectComponent: 'All components',
    cityArea: 'Bengaluru area',
    selectArea: 'All Bengaluru areas',
    searchBtn: 'Search',

    // Bengaluru Live Map Section
    homeMapEyebrow: 'Bengaluru Live Coverage',
    homeMapTitle: 'Blood banks across Bengaluru',
    homeMapDesc: 'Green pins indicate verified inventory; amber pins are awaiting blood bank verification. Click any centre to inspect unit stock by blood group.',
    openFullSearch: 'Open full search & nearest locator',

    // How it works
    howEyebrow: 'How It Works',
    howTitle: 'Three coordinated steps in an emergency',
    howDesc: 'Designed to reduce frantic phone calls between families, blood centres, and voluntary donors.',
    step1Title: 'Search verified stock',
    step1Desc: 'Browse blood banks across Bengaluru on the map, filter by blood group, and check the latest unit counts.',
    step2Title: 'Raise a request',
    step2Desc: 'Submit patient and hospital details once to alert matching donors nearby and get a trackable request ID.',
    step3Title: 'Track dispatch & respond',
    step3Desc: 'Follow donor confirmations, blood bank verification, and live ambulance dispatch on the Bengaluru map.',

    // Awareness section
    awareEyebrow: 'Blood Donation Awareness',
    awareTitle: 'One donation can save up to three lives.',
    awareDesc: 'Whole blood is separated into red cells, platelets, and plasma—meaning a single 350–450 ml donation supports multiple patients.',
    awareFact1Title: '15 minutes to donate',
    awareFact1Desc: 'Registration, mini-health check, and collection take under 30 minutes; your plasma recovers within 48 hours.',
    awareFact2Title: 'Safe 90–120 day gap',
    awareFact2Desc: 'Healthy adults (18–65 yrs, ≥45 kg) can donate whole blood every 3 months (men) or 4 months (women).',
    awareFact3Title: 'Know your compatibility',
    awareFact3Desc: 'O- is the universal red-cell donor for emergencies, while AB+ can receive red cells from any blood type.',
    compatTitle: 'Interactive Compatibility Guide',
    compatHint: 'Select a blood group to see who it can help and receive from:',
    canDonateTo: 'Can donate red cells to',
    canReceiveFrom: 'Can receive red cells from',
    checkEligibility: 'Check donor eligibility',
    learnMore: 'Learn about donation',

    // Search Page & Map
    searchEyebrow: 'Bengaluru Blood Directory',
    searchTitle: 'Find blood near you',
    searchDesc: 'Inspect live blood bank stock across Bengaluru, locate the closest verified bank, or find matching voluntary donors.',
    searchNotice: 'Blood bank stock reflects live demo updates made in the Blood Bank Dashboard. Always call ahead to confirm reservation before travelling.',
    tabBanks: 'Blood banks',
    tabDonors: 'Matching donors',
    showVerifiedOnly: 'Verified only',
    mapTitle: 'Nearby Blood Banks in Bengaluru',
    findNearest: 'Find nearest',
    locating: 'Locating…',
    chooseAreaFallback: 'Or pick your area:',
    yourLocation: 'Your location',
    nearestBadge: 'Nearest',
    kmAway: 'km away',
    verified: 'Verified',
    unverified: 'Unverified',
    lastUpdated: 'Last updated',
    unitsAvailable: 'units',
    totalUnits: 'total units',
    stockByGroup: 'Stock by blood group',
    focusOnMap: 'Show on map',
    noResults: 'No matching blood banks or donors found. Try clearing one of the filters.',
    available: 'Available',
    unavailable: 'Unavailable',
    privateContact: 'Contact details are private until donor accepts',
    legendVerified: 'Verified bank (green)',
    legendUnverified: 'Unverified bank (amber)',
    legendUser: 'Your location',

    // Dashboard & Stock Update
    dashTitle: 'Welcome',
    pleaseLogin: 'Please log in',
    pleaseLoginDesc: 'Dashboards are available after you log in as a donor, blood bank, hospital, or patient.',
    stockPanelTitle: 'Blood Bank Stock & Verification',
    stockPanelDesc: 'Update available units for each blood group and mark your inventory as verified. Changes appear immediately on the Search page and Bengaluru map.',
    switchBranch: 'Demo branch',
    markVerifiedSave: 'Save & Mark as Verified',
    saveStockOnly: 'Save Stock',
    stockSavedMsg: 'Inventory saved and marked as Verified.',
    stockSavedUnverifiedMsg: 'Inventory saved.',
    viewOnSearchMap: 'View on Search Map',
    incomingRequests: 'Incoming requests',
    noOpenRequests: 'No open requests right now.',
    confirmAvailability: 'Confirm availability',
    dispatchBlood: 'Dispatch blood',
    dispatched: 'Dispatched',
    markFulfilled: 'Mark fulfilled',
    cannotFulfil: 'Cannot fulfil',
    reasonPlaceholder: 'Reason if not possible',

    // Donor Dashboard
    matchingRequests: 'Matching blood requests',
    noMatchingRequests: 'No open requests for your blood group right now.',
    accept: 'Accept',
    decline: 'Decline',
    youAccepted: 'You accepted',
    youDeclined: 'You declined',
    myProfile: 'My profile',
    availableToDonate: 'Available to donate',
    lastDonationDate: 'Last donation date',
    nextDonationAfter: 'Next donation possible after',
    saved: 'Saved',
    preScreeningCard: 'Pre-screening',
    retake: 'Retake',
    takePreScreening: 'Take pre-screening',

    // Footer
    footerTagline: 'A Bengaluru community initiative connecting voluntary donors, hospitals, and verified blood centres.',
    footerExplore: 'Explore',
    footerInfo: 'Information',
    footerPrivacy: 'Privacy & consent',
    footerCopyright: '© 2026 BloodConnect · Community healthcare prototype',
    footerDisclaimer: 'This portal complements government services such as e-RaktKosh and does not replace authorized medical providers.',
  },

  kn: {
    // Nav & Global
    banner: 'ಬೆಂಗಳೂರು ಸಮುದಾಯ ಮಾದರಿ: ಪ್ರದರ್ಶನ ಮತ್ತು ಸ್ಥಳೀಯ ದತ್ತಾಂಶ. ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ನೇರವಾಗಿ ಆಸ್ಪತ್ರೆ ಅಥವಾ ರಕ್ತನಿಧಿಯನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    navHome: 'ಮುಖಪುಟ',
    navFindBlood: 'ರಕ್ತ ಹುಡುಕಿ',
    navPreScreening: 'ಪೂರ್ವ ತಪಾಸಣೆ',
    navRequests: 'ತುರ್ತು ವಿನಂತಿ',
    navTrack: 'ವಿನಂತಿ ಟ್ರ್ಯಾಕ್',
    navAbout: 'ನಮ್ಮ ಬಗ್ಗೆ',
    navDashboard: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್',
    login: 'ಲಾಗಿನ್',
    logout: 'ಲಾಗ್ ಔಟ್',
    register: 'ನೋಂದಣಿ',
    notifications: 'ಸೂಚನೆಗಳು',
    viewAllNotifications: 'ಎಲ್ಲಾ ಸೂಚನೆಗಳನ್ನು ನೋಡಿ',

    // Hero & Home
    heroKicker: 'ಬೆಂಗಳೂರು ಸ್ವಯಂಪ್ರೇರಿತ ರಕ್ತದಾನ ಜಾಲ',
    heroTitle1: 'ಪ್ರತಿ ನಿಮಿಷವೂ ಅಮೂಲ್ಯ —',
    heroTitleAccent: 'ಸುರಕ್ಷಿತ ರಕ್ತವನ್ನು ತ್ವರಿತವಾಗಿ ಪಡೆಯಿರಿ.',
    heroSubtitle: 'ಬೆಂಗಳೂರಿನ ದೃಢೀಕೃತ ರಕ್ತನಿಧಿಗಳ ದಾಸ್ತಾನು ಪರಿಶೀಲಿಸಿ, ನಕ್ಷೆಯಲ್ಲಿ ಹತ್ತಿರದ ಕೇಂದ್ರವನ್ನು ಹುಡುಕಿ ಮತ್ತು ನಿಮ್ಮ ಪ್ರದೇಶದ ದಾನಿಗಳೊಂದಿಗೆ ಸಂಪರ್ಕ ಸಾಧಿಸಿ.',
    ctaEmergency: 'ತುರ್ತು ರಕ್ತದ ವಿನಂತಿ',
    ctaDonor: 'ರಕ್ತದಾನಿಗಳಾಗಿ',
    sdgNote: 'UN SDG 3 ಗೆ ಪೂರಕ · e-RaktKosh ಮತ್ತು ಸ್ಥಳೀಯ ರಕ್ತನಿಧಿಗಳಿಗೆ ಬೆಂಬಲ',
    heroCardTitle: 'ಬೆಂಗಳೂರು ಸಮುದಾಯ ಜಾಲ',
    heroCardSub: '8 ಸ್ಥಳೀಯ ಕೇಂದ್ರಗಳು · ತಾಜಾ ದಾಸ್ತಾನು ಮಾಹಿತಿ',

    // Live Stats
    statsUnits: 'ಬೆಂಗಳೂರಿನಲ್ಲಿ ಒಟ್ಟು ಯೂನಿಟ್‌ಗಳು',
    statsVerified: 'ದೃಢೀಕೃತ ರಕ್ತನಿಧಿಗಳು',
    statsDonors: 'ಸಕ್ರಿಯ ರಕ್ತದಾನಿಗಳು',
    statsOpenReq: 'ಪ್ರಸ್ತುತ ವಿನಂತಿಗಳು',
    statsRefreshed: 'ಸ್ಥಳೀಯ ಪಟ್ಟಿಯಿಂದ ನವೀಕರಿಸಲಾಗಿದೆ',

    // Search form
    findBloodTitle: 'ನಿಮ್ಮ ಹತ್ತಿರ ರಕ್ತ ಹುಡುಕಿ',
    findBloodSub: 'ರಕ್ತದ ಗುಂಪು, ಘಟಕ ಮತ್ತು ಬೆಂಗಳೂರು ಪ್ರದೇಶದ ಪ್ರಕಾರ ಹುಡುಕಿ',
    bloodGroup: 'ರಕ್ತದ ಗುಂಪು',
    selectBloodGroup: 'ಎಲ್ಲಾ ರಕ್ತದ ಗುಂಪುಗಳು',
    bloodComponent: 'ರಕ್ತದ ಘಟಕ',
    selectComponent: 'ಎಲ್ಲಾ ಘಟಕಗಳು',
    cityArea: 'ಬೆಂಗಳೂರು ಪ್ರದೇಶ',
    selectArea: 'ಬೆಂಗಳೂರಿನ ಎಲ್ಲಾ ಪ್ರದೇಶಗಳು',
    searchBtn: 'ಹುಡುಕಿ',

    // Bengaluru Live Map Section
    homeMapEyebrow: 'ಬೆಂಗಳೂರು ನೇರ ನಕ್ಷೆ',
    homeMapTitle: 'ಬೆಂಗಳೂರಿನ ರಕ್ತನಿಧಿ ಕೇಂದ್ರಗಳು',
    homeMapDesc: 'ಹಸಿರು ಗುರುತುಗಳು ದೃಢೀಕೃತ ದಾಸ್ತಾನು ತೋರಿಸುತ್ತವೆ; ಕಿತ್ತಳೆ ಗುರುತುಗಳು ದೃಢೀಕರಣಕ್ಕೆ ಬಾಕಿ ಇವೆ. ಪ್ರತಿ ಗುಂಪಿನ ಯೂನಿಟ್‌ಗಳನ್ನು ನೋಡಲು ಪಿನ್ ಕ್ಲಿಕ್ ಮಾಡಿ.',
    openFullSearch: 'ಪೂರ್ಣ ಹುಡುಕಾಟ ಮತ್ತು ಹತ್ತಿರದ ಕೇಂದ್ರ ತೆರೆಯಿರಿ',

    // How it works
    howEyebrow: 'ಕಾರ್ಯವಿಧಾನ',
    howTitle: 'ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಮೂರು ಸರಳ ಹಂತಗಳು',
    howDesc: 'ಕುಟುಂಬಗಳು, ರಕ್ತನಿಧಿಗಳು ಮತ್ತು ದಾನಿಗಳ ನಡುವಿನ ಸಮನ್ವಯವನ್ನು ಸುಲಭಗೊಳಿಸಲು ವಿನ್ಯಾಸಗೊಳಿಸಲಾಗಿದೆ.',
    step1Title: 'ದೃಢೀಕೃತ ದಾಸ್ತಾನು ಹುಡುಕಿ',
    step1Desc: 'ನಕ್ಷೆಯಲ್ಲಿ ಬೆಂಗಳೂರಿನ ರಕ್ತನಿಧಿಗಳನ್ನು ನೋಡಿ, ರಕ್ತದ ಗುಂಪಿನ ಪ್ರಕಾರ ಫಿಲ್ಟರ್ ಮಾಡಿ ಮತ್ತು ನವೀಕೃತ ಯೂನಿಟ್‌ಗಳನ್ನು ಪರಿಶೀಲಿಸಿ.',
    step2Title: 'ತುರ್ತು ವಿನಂತಿ ಸಲ್ಲಿಸಿ',
    step2Desc: 'ರೋಗಿ ಮತ್ತು ಆಸ್ಪತ್ರೆಯ ವಿವರಗಳನ್ನು ನಮೂದಿಸಿ ಹತ್ತಿರದ ದಾನಿಗಳಿಗೆ ಸೂಚನೆ ಕಳುಹಿಸಿ ಮತ್ತು ಟ್ರ್ಯಾಕ್ ಐಡಿ ಪಡೆಯಿರಿ.',
    step3Title: 'ರಕ್ತ ರವಾನೆ ಟ್ರ್ಯಾಕ್ ಮಾಡಿ',
    step3Desc: 'ದಾನಿಗಳ ಒಪ್ಪಿಗೆ, ರಕ್ತನಿಧಿ ದೃಢೀಕರಣ ಮತ್ತು ಬೆಂಗಳೂರಿನ ನಕ್ಷೆಯಲ್ಲಿ ರಕ್ತ ರವಾನೆಯನ್ನು ನೇರವಾಗಿ ಗಮನಿಸಿ.',

    // Awareness section
    awareEyebrow: 'ರಕ್ತದಾನ ಜಾಗೃತಿ',
    awareTitle: 'ಒಂದು ರಕ್ತದಾನವು ಮೂರು ಜೀವಗಳನ್ನು ಉಳಿಸಬಲ್ಲದು.',
    awareDesc: 'ಸಂಪೂರ್ಣ ರಕ್ತವನ್ನು ಕೆಂಪು ರಕ್ತ ಕಣಗಳು, ಪ್ಲೇಟ್‌ಲೆಟ್ಸ್ ಮತ್ತು ಪ್ಲಾಸ್ಮಾ ಆಗಿ ವಿಂಗಡಿಸಲಾಗುತ್ತದೆ.',
    awareFact1Title: 'ಕೇವಲ 15 ನಿಮಿಷಗಳು',
    awareFact1Desc: 'ನೋಂದಣಿ ಮತ್ತು ಆರೋಗ್ಯ ತಪಾಸಣೆ ಸೇರಿದಂತೆ 30 ನಿಮಿಷಗಳಲ್ಲಿ ಪ್ರಕ್ರಿಯೆ ಪೂರ್ಣಗೊಳ್ಳುತ್ತದೆ; 48 ಗಂಟೆಗಳಲ್ಲಿ ಪ್ಲಾಸ್ಮಾ ಮರುಪೂರಣಗೊಳ್ಳುತ್ತದೆ.',
    awareFact2Title: 'ಸುರಕ್ಷಿತ 90–120 ದಿನಗಳ ಅಂತರ',
    awareFact2Desc: 'ಆರೋಗ್ಯವಂತ ವಯಸ್ಕರು (18–65 ವರ್ಷ, ≥45 ಕೆಜಿ) ಪುರುಷರು 3 ತಿಂಗಳಿಗೊಮ್ಮೆ ಮತ್ತು ಮಹಿಳೆಯರು 4 ತಿಂಗಳಿಗೊಮ್ಮೆ ರಕ್ತದಾನ ಮಾಡಬಹುದು.',
    awareFact3Title: 'ಹೊಂದಾಣಿಕೆ ತಿಳಿಯಿರಿ',
    awareFact3Desc: 'O- ತುರ್ತು ಸಂದರ್ಭದಲ್ಲಿ ಸಾರ್ವತ್ರಿಕ ದಾನಿಯಾಗಿದೆ, ಮತ್ತು AB+ ಎಲ್ಲಾ ಗುಂಪುಗಳಿಂದ ಕೆಂಪು ರಕ್ತ ಕಣಗಳನ್ನು ಪಡೆಯಬಹುದು.',
    compatTitle: 'ರಕ್ತದ ಗುಂಪು ಹೊಂದಾಣಿಕೆ ಮಾರ್ಗದರ್ಶಿ',
    compatHint: 'ಯಾರಿಗೆ ನೀಡಬಹುದು ಮತ್ತು ಯಾರಿಂದ ಪಡೆಯಬಹುದು ಎಂದು ನೋಡಲು ಗುಂಪನ್ನು ಆಯ್ಕೆಮಾಡಿ:',
    canDonateTo: 'ಕೆಂಪು ರಕ್ತ ಕಣಗಳನ್ನು ನೀಡಬಹುದಾದ ಗುಂಪುಗಳು',
    canReceiveFrom: 'ಕೆಂಪು ರಕ್ತ ಕಣಗಳನ್ನು ಪಡೆಯಬಹುದಾದ ಗುಂಪುಗಳು',
    checkEligibility: 'ದಾನಿಯ ಅರ್ಹತೆ ಪರಿಶೀಲಿಸಿ',
    learnMore: 'ರಕ್ತದಾನದ ಬಗ್ಗೆ ತಿಳಿಯಿರಿ',

    // Search Page & Map
    searchEyebrow: 'ಬೆಂಗಳೂರು ರಕ್ತನಿಧಿ ಕೈಪಿಡಿ',
    searchTitle: 'ನಿಮ್ಮ ಹತ್ತಿರ ರಕ್ತ ಹುಡುಕಿ',
    searchDesc: 'ಬೆಂಗಳೂರಿನ ರಕ್ತನಿಧಿಗಳ ದಾಸ್ತಾನು ಪರಿಶೀಲಿಸಿ, ಹತ್ತಿರದ ದೃಢೀಕೃತ ಕೇಂದ್ರವನ್ನು ಹುಡುಕಿ ಅಥವಾ ದಾನಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.',
    searchNotice: 'ರಕ್ತನಿಧಿ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ ಮಾಡಿದ ನವೀಕರಣಗಳು ಇಲ್ಲಿ ತಕ್ಷಣ ಕಾಣಿಸುತ್ತವೆ. ತೆರಳುವ ಮೊದಲು ದಯವಿಟ್ಟು ಕರೆ ಮಾಡಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.',
    tabBanks: 'ರಕ್ತನಿಧಿಗಳು',
    tabDonors: 'ಹೊಂದಾಣಿಕೆಯ ದಾನಿಗಳು',
    showVerifiedOnly: 'ದೃಢೀಕೃತ ಮಾತ್ರ',
    mapTitle: 'ಬೆಂಗಳೂರಿನ ಹತ್ತಿರದ ರಕ್ತನಿಧಿಗಳು',
    findNearest: 'ಹತ್ತಿರದ್ದನ್ನು ಹುಡುಕಿ',
    locating: 'ಸ್ಥಳ ಹುಡುಕುತ್ತಿದೆ…',
    chooseAreaFallback: 'ಅಥವಾ ನಿಮ್ಮ ಪ್ರದೇಶವನ್ನು ಆರಿಸಿ:',
    yourLocation: 'ನಿಮ್ಮ ಸ್ಥಳ',
    nearestBadge: 'ಅತಿ ಹತ್ತಿರ',
    kmAway: 'ಕಿ.ಮೀ ದೂರ',
    verified: 'ದೃಢೀಕೃತ',
    unverified: 'ದೃಢೀಕರಿಸಿಲ್ಲ',
    lastUpdated: 'ಕೊನೆಯ ನವೀಕರಣ',
    unitsAvailable: 'ಯೂನಿಟ್‌ಗಳು',
    totalUnits: 'ಒಟ್ಟು ಯೂನಿಟ್‌ಗಳು',
    stockByGroup: 'ರಕ್ತದ ಗುಂಪಿನ ಪ್ರಕಾರ ದಾಸ್ತಾನು',
    focusOnMap: 'ನಕ್ಷೆಯಲ್ಲಿ ತೋರಿಸಿ',
    noResults: 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಫಿಲ್ಟರ್ ಬದಲಾಯಿಸಿ.',
    available: 'ಲಭ್ಯವಿದೆ',
    unavailable: 'ಲಭ್ಯವಿಲ್ಲ',
    privateContact: 'ದಾನಿ ಒಪ್ಪಿದ ನಂತರವೇ ಸಂಪರ್ಕ ವಿವರ ಕಾಣಿಸುತ್ತದೆ',
    legendVerified: 'ದೃಢೀಕೃತ ರಕ್ತನಿಧಿ (ಹಸಿರು)',
    legendUnverified: 'ದೃಢೀಕರಿಸದ ರಕ್ತನಿಧಿ (ಕಿತ್ತಳೆ)',
    legendUser: 'ನಿಮ್ಮ ಸ್ಥಳ',

    // Dashboard & Stock Update
    dashTitle: 'ಸ್ವಾಗತ',
    pleaseLogin: 'ದಯವಿಟ್ಟು ಲಾಗಿನ್ ಆಗಿ',
    pleaseLoginDesc: 'ದಾನಿ, ರಕ್ತನಿಧಿ, ಆಸ್ಪತ್ರೆ ಅಥವಾ ರೋಗಿಯ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ನೋಡಲು ಲಾಗಿನ್ ಆಗಿ.',
    stockPanelTitle: 'ರಕ್ತನಿಧಿ ದಾಸ್ತಾನು ಮತ್ತು ದೃಢೀಕರಣ',
    stockPanelDesc: 'ಪ್ರತಿ ರಕ್ತದ ಗುಂಪಿನ ಯೂನಿಟ್‌ಗಳನ್ನು ನವೀಕರಿಸಿ ಮತ್ತು ದೃಢೀಕೃತ ಎಂದು ಗುರುತಿಸಿ. ಬದಲಾವಣೆಗಳು ಹುಡುಕಾಟ ಪುಟ ಮತ್ತು ಬೆಂಗಳೂರು ನಕ್ಷೆಯಲ್ಲಿ ತಕ್ಷಣ ಕಾಣಿಸುತ್ತವೆ.',
    switchBranch: 'ಡೆಮೊ ಕೇಂದ್ರ ಬದಲಿಸಿ',
    markVerifiedSave: 'ಉಳಿಸಿ ಮತ್ತು ದೃಢೀಕರಿಸಿ',
    saveStockOnly: 'ದಾಸ್ತಾನು ಉಳಿಸಿ',
    stockSavedMsg: 'ದಾಸ್ತಾನು ಉಳಿಸಲಾಗಿದೆ ಮತ್ತು ದೃಢೀಕೃತ ಎಂದು ಗುರುತಿಸಲಾಗಿದೆ.',
    stockSavedUnverifiedMsg: 'ದಾಸ್ತಾನು ಉಳಿಸಲಾಗಿದೆ.',
    viewOnSearchMap: 'ಹುಡುಕಾಟ ನಕ್ಷೆಯಲ್ಲಿ ನೋಡಿ',
    incomingRequests: 'ಬಂದಿರುವ ವಿನಂತಿಗಳು',
    noOpenRequests: 'ಪ್ರಸ್ತುತ ಯಾವುದೇ ತೆರೆದ ವಿನಂತಿಗಳಿಲ್ಲ.',
    confirmAvailability: 'ಲಭ್ಯತೆ ದೃಢೀಕರಿಸಿ',
    dispatchBlood: 'ರಕ್ತ ರವಾನಿಸಿ',
    dispatched: 'ರವಾನಿಸಲಾಗಿದೆ',
    markFulfilled: 'ಪೂರ್ಣಗೊಂಡಿದೆ ಎಂದು ಗುರುತಿಸಿ',
    cannotFulfil: 'ಪೂರೈಸಲು ಸಾಧ್ಯವಿಲ್ಲ',
    reasonPlaceholder: 'ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ಕಾರಣ',

    // Donor Dashboard
    matchingRequests: 'ಹೊಂದಾಣಿಕೆಯ ರಕ್ತ ವಿನಂತಿಗಳು',
    noMatchingRequests: 'ನಿಮ್ಮ ರಕ್ತದ ಗುಂಪಿಗೆ ಪ್ರಸ್ತುತ ಯಾವುದೇ ವಿನಂತಿಗಳಿಲ್ಲ.',
    accept: 'ಒಪ್ಪಿಕೊಳ್ಳಿ',
    decline: 'ತಿರಸ್ಕರಿಸಿ',
    youAccepted: 'ನೀವು ಒಪ್ಪಿಕೊಂಡಿದ್ದೀರಿ',
    youDeclined: 'ನೀವು ತಿರಸ್ಕರಿಸಿದ್ದೀರಿ',
    myProfile: 'ನನ್ನ ಪ್ರೊಫೈಲ್',
    availableToDonate: 'ರಕ್ತದಾನಕ್ಕೆ ಲಭ್ಯವಿದ್ದೇನೆ',
    lastDonationDate: 'ಕೊನೆಯ ರಕ್ತದಾನದ ದಿನಾಂಕ',
    nextDonationAfter: 'ಮುಂದಿನ ರಕ್ತದಾನ ಸಾಧ್ಯವಿರುವ ದಿನಾಂಕ',
    saved: 'ಉಳಿಸಲಾಗಿದೆ',
    preScreeningCard: 'ಪೂರ್ವ ತಪಾಸಣೆ',
    retake: 'ಮತ್ತೆ ಪರೀಕ್ಷಿಸಿ',
    takePreScreening: 'ಪೂರ್ವ ತಪಾಸಣೆ ಮಾಡಿ',

    // Footer
    footerTagline: 'ಸ್ವಯಂಪ್ರೇರಿತ ದಾನಿಗಳು, ಆಸ್ಪತ್ರೆಗಳು ಮತ್ತು ದೃಢೀಕೃತ ರಕ್ತನಿಧಿಗಳನ್ನು ಸಂಪರ್ಕಿಸುವ ಬೆಂಗಳೂರು ಸಮುದಾಯ ಪ್ರಯತ್ನ.',
    footerExplore: 'ಅನ್ವೇಷಿಸಿ',
    footerInfo: 'ಮಾಹಿತಿ',
    footerPrivacy: 'ಗೌಪ್ಯತೆ ಮತ್ತು ಸಮ್ಮತಿ',
    footerCopyright: '© 2026 BloodConnect · ಸಮುದಾಯ ಆರೋಗ್ಯ ಮಾದರಿ',
    footerDisclaimer: 'ಈ ಪೋರ್ಟಲ್ e-RaktKosh ನಂತಹ ಸರ್ಕಾರಿ ಸೇವೆಗಳಿಗೆ ಪೂರಕವಾಗಿದೆ, ಅಧಿಕೃತ ವೈದ್ಯಕೀಯ ಸೇವೆಗೆ ಬದಲಿಯಲ್ಲ.',
  },

  hi: {
    // Nav & Global
    banner: 'बेंगलुरु सामुदायिक प्रोटोटाइप: नमूना और स्थानीय डेटा। आपात स्थिति में सीधे अस्पताल या ब्लड बैंक से संपर्क करें।',
    navHome: 'होम',
    navFindBlood: 'रक्त खोजें',
    navPreScreening: 'पूर्व-जांच',
    navRequests: 'आपात अनुरोध',
    navTrack: 'ट्रैक करें',
    navAbout: 'हमारे बारे में',
    navDashboard: 'डैशबोर्ड',
    login: 'लॉग इन',
    logout: 'लॉग आउट',
    register: 'रजिस्टर करें',
    notifications: 'सूचनाएं',
    viewAllNotifications: 'सभी सूचनाएं देखें',

    // Hero & Home
    heroKicker: 'बेंगलुरु स्वैच्छिक रक्तदान नेटवर्क',
    heroTitle1: 'हर मिनट कीमती है जब',
    heroTitleAccent: 'सुरक्षित रक्त की जरूरत हो।',
    heroSubtitle: 'बेंगलुरु के सत्यापित ब्लड बैंकों का स्टॉक देखें, लाइव मैप पर सबसे नज़दीकी केंद्र खोजें और अपने क्षेत्र के रक्तदाताओं से जुड़ें।',
    ctaEmergency: 'आपातकालीन रक्त अनुरोध',
    ctaDonor: 'रक्तदाता बनें',
    sdgNote: 'UN SDG 3 के अनुरूप · e-RaktKosh और स्थानीय ब्लड बैंकों का सहयोगी',
    heroCardTitle: 'बेंगलुरु सामुदायिक नेटवर्क',
    heroCardSub: '8 स्थानीय केंद्र · ताज़ा स्टॉक अपडेट',

    // Live Stats
    statsUnits: 'बेंगलुरु में कुल यूनिट्स',
    statsVerified: 'सत्यापित ब्लड बैंक',
    statsDonors: 'सक्रिय रक्तदाता',
    statsOpenReq: 'सक्रिय अनुरोध',
    statsRefreshed: 'स्थानीय डायरेक्टरी से अपडेटेड',

    // Search form
    findBloodTitle: 'अपने पास रक्त खोजें',
    findBloodSub: 'ब्लड ग्रुप, घटक और बेंगलुरु क्षेत्र के अनुसार खोजें',
    bloodGroup: 'ब्लड ग्रुप',
    selectBloodGroup: 'सभी ब्लड ग्रुप',
    bloodComponent: 'रक्त घटक',
    selectComponent: 'सभी घटक',
    cityArea: 'बेंगलुरु क्षेत्र',
    selectArea: 'सभी बेंगलुरु क्षेत्र',
    searchBtn: 'खोजें',

    // Bengaluru Live Map Section
    homeMapEyebrow: 'बेंगलुरु लाइव मैप',
    homeMapTitle: 'बेंगलुरु में ब्लड बैंक नेटवर्क',
    homeMapDesc: 'हरे पिन सत्यापित स्टॉक दिखाते हैं; एम्बर पिन सत्यापन की प्रतीक्षा में हैं। प्रत्येक ब्लड ग्रुप के यूनिट देखने के लिए पिन पर क्लिक करें।',
    openFullSearch: 'पूर्ण खोज और नज़दीकी केंद्र खोलें',

    // How it works
    howEyebrow: 'कैसे काम करता है',
    howTitle: 'आपात स्थिति में तीन समन्वित कदम',
    howDesc: 'परिवारों, ब्लड बैंकों और स्वैच्छिक रक्तदाताओं के बीच तेज़ संपर्क के लिए बनाया गया।',
    step1Title: 'सत्यापित स्टॉक खोजें',
    step1Desc: 'बेंगलुरु के मैप पर ब्लड बैंक देखें, ब्लड ग्रुप से फ़िल्टर करें और ताज़ा उपलब्ध यूनिट्स जांचें।',
    step2Title: 'अनुरोध दर्ज करें',
    step2Desc: 'मरीज़ और अस्पताल की जानकारी भरें ताकि नज़दीकी रक्तदाताओं को अलर्ट मिले और ट्रैकिंग आईडी बने।',
    step3Title: 'डिस्पैच और जवाब ट्रैक करें',
    step3Desc: 'रक्तदाता की पुष्टि, ब्लड बैंक सत्यापन और बेंगलुरु मैप पर लाइव डिलीवरी स्थिति देखें।',

    // Awareness section
    awareEyebrow: 'रक्तदान जागरूकता',
    awareTitle: 'एक रक्तदान तीन जीवन बचा सकता है।',
    awareDesc: 'संपूर्ण रक्त को लाल रक्त कोशिकाओं, प्लेटलेट्स और प्लाज़्मा में अलग किया जाता है—जिससे एक दान कई मरीजों की मदद करता है।',
    awareFact1Title: 'केवल 15 मिनट की प्रक्रिया',
    awareFact1Desc: 'पंजीकरण और जांच सहित पूरा समय 30 मिनट से कम होता है; 48 घंटों में प्लाज़्मा फिर से बन जाता है।',
    awareFact2Title: '90–120 दिनों का सुरक्षित अंतराल',
    awareFact2Desc: 'स्वस्थ वयस्क (18–65 वर्ष, ≥45 किग्रा) पुरुष हर 3 महीने और महिलाएं हर 4 महीने में रक्तदान कर सकती हैं।',
    awareFact3Title: 'ब्लड ग्रुप मिलान जानें',
    awareFact3Desc: 'आपात स्थिति में O- सार्वभौमिक दाता है, जबकि AB+ किसी भी ब्लड ग्रुप से लाल रक्त कोशिकाएं प्राप्त कर सकता है।',
    compatTitle: 'इंटरैक्टिव ब्लड ग्रुप मिलान गाइड',
    compatHint: 'यह देखने के लिए ब्लड ग्रुप चुनें कि वह किसे दे सकता है और किससे ले सकता है:',
    canDonateTo: 'लाल रक्त कोशिकाएं दे सकते हैं',
    canReceiveFrom: 'लाल रक्त कोशिकाएं ले सकते हैं',
    checkEligibility: 'पात्रता जांचें (प्री-स्क्रीनिंग)',
    learnMore: 'रक्तदान के बारे में जानें',

    // Search Page & Map
    searchEyebrow: 'बेंगलुरु ब्लड बैंक डायरेक्टरी',
    searchTitle: 'अपने पास रक्त खोजें',
    searchDesc: 'बेंगलुरु के ब्लड बैंकों में लाइव स्टॉक देखें, नज़दीकी सत्यापित केंद्र ढूंढें या मेल खाने वाले रक्तदाता खोजें।',
    searchNotice: 'स्टॉक संख्याएं ब्लड बैंक डैशबोर्ड में किए गए अपडेट दिखाती हैं। यात्रा से पहले कृपया फोन पर पुष्टि जरूर करें।',
    tabBanks: 'ब्लड बैंक',
    tabDonors: 'रक्तदाता',
    showVerifiedOnly: 'केवल सत्यापित',
    mapTitle: 'बेंगलुरु में नज़दीकी ब्लड बैंक',
    findNearest: 'सबसे नज़दीकी खोजें',
    locating: 'स्थान खोज रहे हैं…',
    chooseAreaFallback: 'या अपना क्षेत्र चुनें:',
    yourLocation: 'आपका स्थान',
    nearestBadge: 'सबसे नज़दीक',
    kmAway: 'किमी दूर',
    verified: 'सत्यापित',
    unverified: 'असत्यापित',
    lastUpdated: 'अंतिम अपडेट',
    unitsAvailable: 'यूनिट्स',
    totalUnits: 'कुल यूनिट्स',
    stockByGroup: 'ब्लड ग्रुप के अनुसार स्टॉक',
    focusOnMap: 'मैप पर देखें',
    noResults: 'कोई परिणाम नहीं मिला। कृपया फ़िल्टर बदलकर पुनः प्रयास करें।',
    available: 'उपलब्ध',
    unavailable: 'अनुपलब्ध',
    privateContact: 'रक्तदाता के स्वीकार करने पर ही संपर्क विवरण दिखता है',
    legendVerified: 'सत्यापित बैंक (हरा)',
    legendUnverified: 'असत्यापित बैंक (एम्बर)',
    legendUser: 'आपका स्थान',

    // Dashboard & Stock Update
    dashTitle: 'स्वागत है',
    pleaseLogin: 'कृपया लॉग इन करें',
    pleaseLoginDesc: 'डैशबोर्ड देखने के लिए डोनर, ब्लड बैंक, अस्पताल या मरीज़ के रूप में लॉग इन करें।',
    stockPanelTitle: 'ब्लड बैंक स्टॉक और सत्यापन',
    stockPanelDesc: 'हर ब्लड ग्रुप के उपलब्ध यूनिट्स अपडेट करें और इन्वेंटरी को सत्यापित करें। बदलाव तुरंत खोज पृष्ठ और बेंगलुरु मैप पर दिखेंगे।',
    switchBranch: 'डेमो शाखा बदलें',
    markVerifiedSave: 'सेव करें और सत्यापित चिह्नित करें',
    saveStockOnly: 'स्टॉक सेव करें',
    stockSavedMsg: 'स्टॉक सेव हो गया और सत्यापित चिह्नित किया गया।',
    stockSavedUnverifiedMsg: 'स्टॉक सेव हो गया।',
    viewOnSearchMap: 'खोज मैप पर देखें',
    incomingRequests: 'आने वाले अनुरोध',
    noOpenRequests: 'अभी कोई खुला अनुरोध नहीं है।',
    confirmAvailability: 'उपलब्धता पुष्टि करें',
    dispatchBlood: 'रक्त भेजें',
    dispatched: 'भेजा गया',
    markFulfilled: 'पूर्ण चिह्नित करें',
    cannotFulfil: 'पूरा नहीं कर सकते',
    reasonPlaceholder: 'असमर्थ होने का कारण',

    // Donor Dashboard
    matchingRequests: 'मेल खाने वाले रक्त अनुरोध',
    noMatchingRequests: 'अभी आपके ब्लड ग्रुप के लिए कोई खुला अनुरोध नहीं है।',
    accept: 'स्वीकार करें',
    decline: 'अस्वीकार करें',
    youAccepted: 'आपने स्वीकार किया',
    youDeclined: 'आपने अस्वीकार किया',
    myProfile: 'मेरी प्रोफ़ाइल',
    availableToDonate: 'रक्तदान के लिए उपलब्ध',
    lastDonationDate: 'अंतिम रक्तदान तिथि',
    nextDonationAfter: 'अगला रक्तदान संभव',
    saved: 'सेव किया गया',
    preScreeningCard: 'पूर्व-जांच',
    retake: 'दोबारा जांचें',
    takePreScreening: 'पूर्व-जांच करें',

    // Footer
    footerTagline: 'स्वैच्छिक रक्तदाताओं, अस्पतालों और सत्यापित ब्लड बैंकों को जोड़ने वाली बेंगलुरु की सामुदायिक पहल।',
    footerExplore: 'देखें',
    footerInfo: 'जानकारी',
    footerPrivacy: 'गोपनीयता और सहमति',
    footerCopyright: '© 2026 BloodConnect · सामुदायिक स्वास्थ्य प्रोटोटाइप',
    footerDisclaimer: 'यह पोर्टल e-RaktKosh जैसी सरकारी सेवाओं का सहयोगी है और अधिकृत चिकित्सा सेवा का विकल्प नहीं है।',
  },
} as const

export type TranslationKey = keyof typeof dict.en

type LangContextValue = {
  lang: Lang
  setLang: (lang: Lang) => void
  t: (key: TranslationKey) => string
}

const LangContext = createContext<LangContextValue>({
  lang: 'en',
  setLang: () => {},
  t: (key) => dict.en[key],
})

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<Lang>('en')

  useEffect(() => {
    try {
      const saved = localStorage.getItem(LANG_KEY) as Lang | null
      if (saved && (saved === 'en' || saved === 'kn' || saved === 'hi')) {
        setLangState(saved)
        document.documentElement.lang = saved
      }
    } catch {}
  }, [])

  const setLang = (next: Lang) => {
    setLangState(next)
    try {
      localStorage.setItem(LANG_KEY, next)
      document.documentElement.lang = next
    } catch {}
  }

  const t = (key: TranslationKey): string => dict[lang]?.[key] ?? dict.en[key]

  return (
    <LangContext.Provider value={{ lang, setLang, t }}>
      {children}
    </LangContext.Provider>
  )
}

export function useLang() {
  return useContext(LangContext)
}

export function LanguageSwitcher() {
  const { lang, setLang } = useLang()
  const options: { code: Lang; label: string; native: string }[] = [
    { code: 'en', label: 'English', native: 'EN' },
    { code: 'kn', label: 'Kannada', native: 'ಕನ್ನಡ' },
    { code: 'hi', label: 'Hindi', native: 'हिन्दी' },
  ]
  return (
    <div
      role="group"
      aria-label="Language selector"
      className="inline-flex items-center rounded-lg border border-border bg-muted p-0.5"
    >
      {options.map((opt) => {
        const active = lang === opt.code
        return (
          <button
            key={opt.code}
            type="button"
            onClick={() => setLang(opt.code)}
            aria-label={opt.label}
            aria-pressed={active}
            className={`whitespace-nowrap shrink-0 rounded-md px-2.5 py-1.5 text-xs font-semibold transition-colors ${
              active
                ? 'bg-background text-primary shadow-xs'
                : 'text-muted-foreground hover:text-foreground'
            }`}
          >
            {opt.native}
          </button>
        )
      })}
    </div>
  )
}
