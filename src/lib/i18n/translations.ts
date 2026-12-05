export type Language = "en" | "ta";

export interface TranslationSchema {
  brand: {
    name: string;
    appName: string;
    offerBadge: string;
    welcomeTitle: string;
    welcomeSubtitle: string;
    region: string;
    logoSub: string;
  };
  nav: {
    studentProfile: string;
    points: string;
    leaderboard: string;
    card: string;
    offers: string;
    order: string;
    contact: string;
    adminLogin: string;
  };
  profilePage: {
    rankLabel: string;
    notSelectedRank: string;
    profileCardHeading: string;
    profileHint: string;
  };
  pointsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    placeholder: string;
    searchBtn: string;
    clearBtn: string;
    viewLeaderboardBtn: string;
    privacyNote: string;
    demoBanner: string;
    quickTryLabel: string;
    emptyInputError: string;
    noResultTitle: string;
    noResultDesc: string;
    resultLabels: {
      name: string;
      membershipType: string;
      points: string;
      rank: string;
      highlightInBoard: string;
    };
  };
  leaderboardSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    demoBanner: string;
    refreshBtn: string;
    refreshingBtn: string;
    autoRefreshLabel: string;
    lastUpdatedLabel: string;
    totalPublishedLabel: string;
    columns: {
      rank: string;
      studentName: string;
      membershipType: string;
      points: string;
    };
    pointsUnit: string;
    tieNote: string;
    emptyTitle: string;
    emptyDesc: string;
    sortingRuleNote: string;
  };
  cardSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    activeBadge: string;
    goldHeadingLabel: string;
    memberNameLabel: string;
    sampleMemberName: string;
    memberIdLabel: string;
    sampleMemberId: string;
    pointsLabel: string;
    samplePoints: string;
    qrOptionalLabel: string;
    architectureTitle: string;
    architectureDesc: string;
    futureCategoriesLabel: string;
    futureCategoriesNote: string;
  };
  offersSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    shopOnlyNotice: string;
    cards: {
      title: string;
      badge: string;
      desc: string;
    }[];
    rewardsTitle: string;
    rewardsSubtitle: string;
    rewards: {
      title: string;
      desc: string;
      tag: string;
    }[];
  };
  orderSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    noLoginBadge: string;
    servicesTitle: string;
    workflowTitle: string;
    workflowSteps: string[];
    phase9Note: string;
    formTitle: string;
    fields: {
      studentName: string;
      collegeName: string;
      mobileNumber: string;
      serviceType: string;
      pagesCount: string;
      printColor: string;
      bwOption: string;
      colourOption: string;
      printSide: string;
      singleSideOption: string;
      doubleSideOption: string;
      bindingRequired: string;
      deliveryMethod: string;
      pickupOption: string;
      deliveryOption: string;
      instructions: string;
      submitBtn: string;
    };
    validationError: string;
    previewSubmittedTitle: string;
    previewSubmittedDesc: string;
  };
  contactSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    addressLabel: string;
    addressValue: string;
    phoneLabel: string;
    phoneValue: string;
    hoursLabel: string;
    hoursValue: string;
    paymentLabel: string;
    paymentValue: string;
  };
  footer: {
    desc: string;
    publicAccessNote: string;
    adminPortalLink: string;
    copyright: string;
  };
  adminLogin: {
    backHome: string;
    badge: string;
    title: string;
    subtitle: string;
    usernameLabel: string;
    usernamePlaceholder: string;
    passwordLabel: string;
    passwordPlaceholder: string;
    submitBtn: string;
    securityRulesTitle: string;
    securityRules: string[];
    phase5Notice: string;
  };
}

export const translations: Record<Language, TranslationSchema> = {
  en: {
    brand: {
      name: "SUPER SPEED XEROX",
      appName: "SUPER SPEED XEROX MEMBERSHIP",
      offerBadge: "STUDENT MEMBERSHIP OFFER",
      welcomeTitle: "Welcome to SUPER SPEED XEROX Student Membership.",
      welcomeSubtitle:
        "Check your live student loyalty points, track your Student Leaderboard rank, preview your Gold-headed digital membership card, and submit Xerox & printing orders easily — no student login required.",
      region: "Tamil Nadu, India",
      logoSub: "STUDENT MEMBERSHIP",
    },
    nav: {
      studentProfile: "Student Profile",
      points: "Student Points",
      leaderboard: "Leaderboard",
      card: "Membership Card",
      offers: "Student Offers",
      order: "Xerox Orders",
      contact: "Contact",
      adminLogin: "Admin Login",
    },
    profilePage: {
      rankLabel: "Current Rank",
      notSelectedRank: "Search below to view Rank",
      profileCardHeading: "Student Profile & Digital Membership Card",
      profileHint:
        "Search your name or Membership ID below to load your Student Profile & Gold Digital Membership Card.",
    },
    pointsSection: {
      eyebrow: "SECTION 1 • INSTANT POINTS LOOKUP",
      title: "CHECK YOUR STUDENT POINTS",
      subtitle:
        "Enter your Student Name or Student Membership ID to view your approved public membership points. No password needed.",
      placeholder: "Enter Student Name or Membership ID (e.g. SSX-STD-0001)",
      searchBtn: "Check Points",
      clearBtn: "Clear",
      viewLeaderboardBtn: "VIEW LEADERBOARD",
      privacyNote:
        "Privacy Protected: Only Student Name, Membership Type, and Current Points are displayed publicly. Register numbers and private documents are never shown.",
      demoBanner:
        "TEMPORARY DEMO DATA (Phase 2 UI Testing Only) — These sample records are for testing search & ranking. Live Google Sheets sync will be connected in Phases 3–4.",
      quickTryLabel: "Try Demo Search:",
      emptyInputError: "Please enter a Student Name or Student Membership ID to search.",
      noResultTitle: "No matching published student found",
      noResultDesc:
        "Please check the spelling of your Student Name or Membership ID. Only approved & published students appear here.",
      resultLabels: {
        name: "Student Name",
        membershipType: "Membership Type",
        points: "Points",
        rank: "Leaderboard Rank",
        highlightInBoard: "See in Leaderboard",
      },
    },
    leaderboardSection: {
      eyebrow: "SECTION 2 • AUTOMATIC RANKING",
      title: "VIEW LEADERBOARD",
      subtitle:
        "Students are ranked automatically from highest points to lowest points. Only approved public fields appear below.",
      demoBanner:
        "TEMPORARY DEMO DATA (Phase 2) — Demonstrating automatic sorting & equal-points tie-ranking. Real student records from Google Sheets will replace this in Phase 4.",
      refreshBtn: "Refresh Leaderboard",
      refreshingBtn: "Refreshing...",
      autoRefreshLabel: "Auto-refresh every 30s",
      lastUpdatedLabel: "Last updated",
      totalPublishedLabel: "Published Students",
      columns: {
        rank: "Rank",
        studentName: "Student Name",
        membershipType: "Membership Type",
        points: "Points",
      },
      pointsUnit: "Points",
      tieNote: "Equal points share the same rank",
      emptyTitle: "No published students yet",
      emptyDesc:
        "Approved and published student records will appear here sorted from highest points to lowest.",
      sortingRuleNote:
        "Sorting Rule: Rank 1 = Highest Points • Automatic tie-ranking • No register numbers, phone numbers, or private documents are ever displayed.",
    },
    cardSection: {
      eyebrow: "SECTION 3 • DIGITAL MEMBERSHIP CARD",
      title: "Student Membership Card",
      subtitle:
        "Every membership card features a premium Gold heading, unique Membership ID, and clean mobile-friendly layout.",
      activeBadge: "ACTIVE IN FIRST RELEASE",
      goldHeadingLabel: "STUDENT MEMBERSHIP",
      memberNameLabel: "MEMBER NAME",
      sampleMemberName: "APPROVED STUDENT",
      memberIdLabel: "MEMBERSHIP ID",
      sampleMemberId: "SSX-STD-0001",
      pointsLabel: "CURRENT POINTS",
      samplePoints: "---",
      qrOptionalLabel: "QR Verification (Optional)",
      architectureTitle: "Scalable Multi-Category Card Architecture",
      architectureDesc:
        "In this first release, only STUDENT MEMBERSHIP is active publicly. The system is already built to support additional card categories configured by the Admin in the future without rebuilding the app:",
      futureCategoriesLabel: "Prepared Future Categories (Inactive until Admin enables):",
      futureCategoriesNote:
        "GENERAL MEMBERSHIP (Gold Heading: MEMBERSHIP CARD) • BUSINESS MEMBERSHIP (Gold Heading: BUSINESS MEMBERSHIP)",
    },
    offersSection: {
      eyebrow: "SECTION 4 • STUDENT BENEFITS",
      title: "Student Offers & Loyalty Perks",
      subtitle:
        "Designed for school, college, and university students across Tamil Nadu. Earn points on your Xerox, printing, and document needs.",
      shopOnlyNotice:
        "All student offers, discounts, and points are valid exclusively at the participating SUPER SPEED XEROX shop and managed by the shop administrator.",
      cards: [
        {
          title: "Xerox & Study Notes Savings",
          badge: "Student Priority",
          desc: "Save on everyday lecture notes, question banks, and bulk study photocopies in ₹.",
        },
        {
          title: "Project, Record & Thesis Printing",
          badge: "Print & Binding",
          desc: "Colour printing, black & white printing, spiral binding, and lamination tailored for semester submissions.",
        },
        {
          title: "Points & Leaderboard Rewards",
          badge: "Loyalty Points",
          desc: "Every admin-approved bill updates your Google Sheets points balance and boosts your rank on the public Student Leaderboard.",
        },
      ],
      rewardsTitle: "Student Rewards & Redemption Options",
      rewardsSubtitle:
        "Points earned on verified shop bills can be redeemed for shop benefits managed by the SUPER SPEED XEROX administrator.",
      rewards: [
        {
          title: "Free Xerox Pages",
          desc: "Redeem points for complimentary A4 black & white photocopy pages.",
          tag: "Popular",
        },
        {
          title: "Project & Thesis Binding Discount",
          desc: "Save ₹ on spiral binding, soft binding, and lamination for final-year reports.",
          tag: "Student Offer",
        },
        {
          title: "Colour & Document Print Voucher",
          desc: "Apply loyalty points toward colour charts, cover pages, and assignment printouts.",
          tag: "Print Reward",
        },
      ],
    },
    orderSection: {
      eyebrow: "SECTION 5 • QUICK ORDER",
      title: "Xerox / Printing Order",
      subtitle:
        "Submit your Xerox, printing, scanning, or binding order directly — no student username or password needed.",
      noLoginBadge: "No Student Login Required",
      servicesTitle: "Supported Shop Services",
      workflowTitle: "How Student Orders Will Work",
      workflowSteps: [
        "1. Enter your Name, College Name, Mobile Number & select the Service Type.",
        "2. Choose page count, Black & White or Colour, Single/Double side, Binding, and Pickup or Delivery.",
        "3. Receive a unique Order ID saved securely to Google Sheets (Orders sheet) with optional WhatsApp contact.",
      ],
      phase9Note:
        "Preview Order Form (Phase 2 UI): Live submission to Google Sheets (Orders sheet) and Order ID generation will be connected in Phases 3 & 9.",
      formTitle: "Student Xerox / Printing Order Form",
      fields: {
        studentName: "Student Name",
        collegeName: "College Name",
        mobileNumber: "Mobile Number",
        serviceType: "Service Type",
        pagesCount: "Number of Pages",
        printColor: "Print Colour",
        bwOption: "Black & White",
        colourOption: "Colour",
        printSide: "Printing Side",
        singleSideOption: "Single Side",
        doubleSideOption: "Double Side",
        bindingRequired: "Binding Required",
        deliveryMethod: "Pickup or Delivery",
        pickupOption: "Shop Pickup",
        deliveryOption: "Local Delivery (if available)",
        instructions: "Additional Instructions",
        submitBtn: "Preview Order Request",
      },
      validationError:
        "Please enter Student Name, College Name, a valid 10-digit Mobile Number, and Number of Pages (at least 1).",
      previewSubmittedTitle: "Order Form Validated (UI Preview Only)",
      previewSubmittedDesc:
        "This order was NOT sent to Google Sheets yet because database integration begins in Phase 3 / Phase 9. Your form inputs are ready!",
    },
    contactSection: {
      eyebrow: "SECTION 6 • CONTACT INFORMATION",
      title: "SUPER SPEED XEROX Shop Contact",
      subtitle:
        "Visit our shop in Tamil Nadu or reach out for student orders and membership queries.",
      addressLabel: "Shop Location",
      addressValue: "Main Road, Tamil Nadu, India (Configurable in Google Sheets Settings)",
      phoneLabel: "Phone / WhatsApp",
      phoneValue: "+91 98XXX XXXXX (Configured by Shop Admin)",
      hoursLabel: "Shop Hours",
      hoursValue: "Monday – Saturday: 8:30 AM – 9:00 PM | Sunday: 9:30 AM – 2:00 PM",
      paymentLabel: "Accepted Payments",
      paymentValue: "Cash & UPI at Shop Counter (No unverified online payment claims)",
    },
    footer: {
      desc: "SUPER SPEED XEROX – Smart Membership Card & Student Leaderboard Management System powered by Google Sheets & Google Apps Script.",
      publicAccessNote:
        "Public Website: Read-only approved student points & leaderboard. Only the Shop Administrator can add or edit records.",
      adminPortalLink: "Private Admin Login",
      copyright: "SUPER SPEED XEROX • Tamil Nadu, India • Currency: INR (₹)",
    },
    adminLogin: {
      backHome: "Back to Public Website",
      badge: "PRIVATE ADMIN AREA",
      title: "Administrator Login",
      subtitle:
        "Restricted strictly to the SUPER SPEED XEROX business owner. Public registration, student login, and staff login are disabled.",
      usernameLabel: "Admin Username or Email",
      usernamePlaceholder: "Enter administrator username or email",
      passwordLabel: "Password",
      passwordPlaceholder: "Enter administrator password",
      submitBtn: "Sign In to Admin Dashboard",
      securityRulesTitle: "Security Architecture",
      securityRules: [
        "Only ONE administrator account initially — no public admin signup.",
        "Admin password is NEVER stored in frontend React/TypeScript code.",
        "Verified server-side via Google Apps Script Properties with session expiry & brute-force protection.",
      ],
      phase5Notice:
        "Phase 1 Preview: Live admin authentication and dashboard controls will be wired in Phases 3 & 5 using Google Apps Script.",
    },
  },
  ta: {
    brand: {
      name: "SUPER SPEED XEROX",
      appName: "SUPER SPEED XEROX உறுப்பினர் தளம்",
      offerBadge: "STUDENT MEMBERSHIP OFFER",
      welcomeTitle: "SUPER SPEED XEROX மாணவர் உறுப்பினர் திட்டத்திற்கு நல்வரவு.",
      welcomeSubtitle:
        "உங்கள் மாணவர் புள்ளிகளை உடனே பார்க்கவும், Student Leaderboard தரவரிசையைக் காணவும், தங்கத் தலைப்புடன் கூடிய டிஜிட்டல் உறுப்பினர் அட்டையைப் பார்க்கவும் மற்றும் ஜெராக்ஸ் / பிரிண்டிங் ஆர்டர் செய்யவும் — மாணவர்களுக்கு தனி Login தேவையில்லை.",
      region: "தமிழ்நாடு, இந்தியா",
      logoSub: "மாணவர் உறுப்பினர் திட்டம்",
    },
    nav: {
      studentProfile: "மாணவர் விவரம்",
      points: "மாணவர் புள்ளிகள்",
      leaderboard: "தரவரிசை (Leaderboard)",
      card: "உறுப்பினர் அட்டை",
      offers: "மாணவர் சலுகைகள்",
      order: "ஜெராக்ஸ் ஆர்டர்",
      contact: "தொடர்பு",
      adminLogin: "Admin உள்நுழைவு",
    },
    profilePage: {
      rankLabel: "தற்போதைய Rank",
      notSelectedRank: "Rank பார்க்க கீழே தேடுங்கள்",
      profileCardHeading: "மாணவர் விவரம் & டிஜிட்டல் உறுப்பினர் அட்டை",
      profileHint:
        "உங்கள் மாணவர் விவரம் & தங்கத் தலைப்பு டிஜிட்டல் அட்டையைக் காண கீழே உங்கள் பெயர் அல்லது Membership ID-ஐத் தேடுங்கள்.",
    },
    pointsSection: {
      eyebrow: "பிரிவு 1 • உடனடி புள்ளிகள் தேடல்",
      title: "CHECK YOUR STUDENT POINTS",
      subtitle:
        "உங்கள் மாணவர் பெயர் அல்லது Student Membership ID-ஐ உள்ளிட்டு உங்கள் தற்போதைய புள்ளிகளைப் பாருங்கள். கடவுச்சொல் தேவையில்லை.",
      placeholder: "மாணவர் பெயர் அல்லது Membership ID-ஐ உள்ளிடவும் (உதா: SSX-STD-0001)",
      searchBtn: "புள்ளிகளைப் பார்",
      clearBtn: "அழி",
      viewLeaderboardBtn: "VIEW LEADERBOARD",
      privacyNote:
        "தனியுரிமை பாதுகாப்பு: மாணவர் பெயர், உறுப்பினர் வகை மற்றும் தற்போதைய புள்ளிகள் மட்டுமே பொதுவில் தெரியும். Register எண் மற்றும் தனிப்பட்ட ஆவணங்கள் ஒருபோதும் காட்டப்படாது.",
      demoBanner:
        "தற்காலிக மாதிரி தரவு (Phase 2 சோதனைக்காக மட்டும்) — தேடல் & தரவரிசை செயல்பாட்டைச் சோதிக்க இந்த மாதிரி பதிவுகள் காட்டப்படுகின்றன. Phase 3–4-இல் உண்மையான Google Sheets தரவு இணைக்கப்படும்.",
      quickTryLabel: "மாதிரி தேடல் முயற்சி:",
      emptyInputError: "தேட மாணவர் பெயர் அல்லது Student Membership ID-ஐ உள்ளிடவும்.",
      noResultTitle: "பொருந்தும் அங்கீகரிக்கப்பட்ட மாணவர் இல்லை",
      noResultDesc:
        "பெயர் அல்லது Membership ID எழுத்துப்பிழையைச் சரிபார்க்கவும். அங்கீகரிக்கப்பட்ட மற்றும் வெளியிடப்பட்ட மாணவர்கள் மட்டுமே இங்கே தெரிவார்கள்.",
      resultLabels: {
        name: "மாணவர் பெயர்",
        membershipType: "உறுப்பினர் வகை",
        points: "புள்ளிகள்",
        rank: "Leaderboard தரவரிசை",
        highlightInBoard: "Leaderboard-இல் பார்",
      },
    },
    leaderboardSection: {
      eyebrow: "பிரிவு 2 • தானியங்கி தரவரிசைப் பட்டியல்",
      title: "VIEW LEADERBOARD",
      subtitle:
        "அதிக புள்ளிகள் பெற்ற மாணவர்கள் முதல் வரிசையில் தானாக வருவார்கள். அங்கீகரிக்கப்பட்ட பொது விவரங்கள் மட்டுமே கீழே காட்டப்படும்.",
      demoBanner:
        "தற்காலிக மாதிரி தரவு (Phase 2) — தானியங்கி வரிசைப்படுத்தல் & சம புள்ளி தரவரிசையைக் காட்ட. Phase 4-இல் Google Sheets உண்மையான தரவு இதற்குப் பதிலாக வரும்.",
      refreshBtn: "புதுப்பிக்கவும் (Refresh)",
      refreshingBtn: "புதுப்பிக்கிறது...",
      autoRefreshLabel: "30 வினாடிக்கு ஒருமுறை தானாகப் புதுப்பிக்கும்",
      lastUpdatedLabel: "கடைசி புதுப்பிப்பு",
      totalPublishedLabel: "வெளியிடப்பட்ட மாணவர்கள்",
      columns: {
        rank: "தரவரிசை (Rank)",
        studentName: "மாணவர் பெயர்",
        membershipType: "உறுப்பினர் வகை",
        points: "புள்ளிகள்",
      },
      pointsUnit: "புள்ளிகள்",
      tieNote: "சம புள்ளிகளுக்கு ஒரே தரவரிசை வழங்கப்படும்",
      emptyTitle: "வெளியிடப்பட்ட மாணவர்கள் இல்லை",
      emptyDesc:
        "அங்கீகரிக்கப்பட்ட மற்றும் வெளியிடப்பட்ட மாணவர் பதிவுகள் அதிக புள்ளிகள் அடிப்படையில் இங்கே வரிசையாக வரும்.",
      sortingRuleNote:
        "வரிசை விதி: Rank 1 = அதிக புள்ளிகள் • சம புள்ளிகளுக்கு ஒரே தரவரிசை • Register எண், மொபைல் எண் அல்லது ஆவணங்கள் ஒருபோதும் காட்டப்படாது.",
    },
    cardSection: {
      eyebrow: "பிரிவு 3 • டிஜிட்டல் உறுப்பினர் அட்டை",
      title: "மாணவர் உறுப்பினர் அட்டை (Student Membership Card)",
      subtitle:
        "ஒவ்வொரு உறுப்பினர் அட்டையும் பிரீமியம் தங்க (Gold) தலைப்பு, தனித்துவமான Membership ID மற்றும் மொபைல்-நட்பு வடிவமைப்புடன் இருக்கும்.",
      activeBadge: "முதல் வெளியீட்டில் செயல்பாட்டில் உள்ளது",
      goldHeadingLabel: "STUDENT MEMBERSHIP",
      memberNameLabel: "உறுப்பினர் பெயர்",
      sampleMemberName: "அங்கீகரிக்கப்பட்ட மாணவர்",
      memberIdLabel: "உறுப்பினர் ID",
      sampleMemberId: "SSX-STD-0001",
      pointsLabel: "தற்போதைய புள்ளிகள்",
      samplePoints: "---",
      qrOptionalLabel: "QR சரிபார்ப்பு (விருப்பம்)",
      architectureTitle: "எதிர்கால விரிவாக்கத்திற்கு ஏற்ற கார்டு கட்டமைப்பு",
      architectureDesc:
        "முதல் வெளியீட்டில் STUDENT MEMBERSHIP மட்டுமே பொதுவில் செயல்பாட்டில் உள்ளது. எதிர்காலத்தில் புதிய செயலியை உருவாக்காமலேயே Admin கீழ்க்காணும் பிரிவுகளை இயக்கலாம்:",
      futureCategoriesLabel: "எதிர்காலத்திற்காக தயாராக உள்ள பிரிவுகள் (Admin இயக்கும் வரை மறைந்திருக்கும்):",
      futureCategoriesNote:
        "GENERAL MEMBERSHIP (தங்க தலைப்பு: MEMBERSHIP CARD) • BUSINESS MEMBERSHIP (தங்க தலைப்பு: BUSINESS MEMBERSHIP)",
    },
    offersSection: {
      eyebrow: "பிரிவு 4 • மாணவர் சலுகைகள்",
      title: "மாணவர் சலுகைகள் & நன்மைகள்",
      subtitle:
        "தமிழ்நாடு முழுவதும் உள்ள பள்ளி, கல்லூரி மற்றும் பல்கலைக்கழக மாணவர்களுக்காக உருவாக்கப்பட்டது.",
      shopOnlyNotice:
        "அனைத்து மாணவர் சலுகைகள், தள்ளுபடிகள் மற்றும் புள்ளிகள் பங்கேற்கும் SUPER SPEED XEROX கடையில் மட்டுமே செல்லுபடியாகும்; கடை Admin இவற்றை நிர்வகிப்பார்.",
      cards: [
        {
          title: "ஜெராக்ஸ் & நோட்ஸ் சேமிப்பு",
          badge: "மாணவர் முன்னுரிமை",
          desc: "தினசரி வகுப்பு நோட்ஸ், வினாத்தாள்கள் மற்றும் மொத்த ஜெராக்ஸ் செலவுகளில் ₹ சேமிப்பு.",
        },
        {
          title: "ப்ராஜெக்ட், ரெக்கார்ட் & தீசிஸ் பிரிண்டிங்",
          badge: "பிரிண்ட் & பைண்டிங்",
          desc: "வண்ண பிரிண்டிங், கருப்பு-வெள்ளை பிரிண்டிங், ஸ்பைரல் பைண்டிங் மற்றும் லேமினேஷன் சேவைகள்.",
        },
        {
          title: "புள்ளிகள் & Leaderboard வெகுமதிகள்",
          badge: "லாயல்டி புள்ளிகள்",
          desc: "Admin பதிவு செய்யும் ஒவ்வொரு பில்லுக்கும் உங்கள் Google Sheets புள்ளிகள் அதிகரித்து Leaderboard-இல் முன்னேறலாம்.",
        },
      ],
      rewardsTitle: "மாணவர் வெகுமதிகள் & பயன்பாட்டு விருப்பங்கள்",
      rewardsSubtitle:
        "சரிபார்க்கப்பட்ட கடை பில்களில் சேரும் புள்ளிகளை SUPER SPEED XEROX Admin அனுமதியுடன் கடை சலுகைகளாக மாற்றலாம்.",
      rewards: [
        {
          title: "இலவச ஜெராக்ஸ் பக்கங்கள்",
          desc: "இலவச A4 கருப்பு-வெள்ளை ஜெராக்ஸ் பக்கங்களுக்கு உங்கள் புள்ளிகளைப் பயன்படுத்தலாம்.",
          tag: "பிரபலம்",
        },
        {
          title: "ப்ராஜெக்ட் & தீசிஸ் பைண்டிங் சலுகை",
          desc: "ஸ்பைரல் பைண்டிங், சாஃப்ட் பைண்டிங் மற்றும் லேமினேஷன் கட்டணத்தில் ₹ சேமிப்பு.",
          tag: "மாணவர் சலுகை",
        },
        {
          title: "வண்ண & ஆவண பிரிண்ட் வவுச்சர்",
          desc: "கலர் பிரிண்ட், கவர் பேஜ் மற்றும் அசைன்மென்ட் பிரிண்டுகளுக்குப் புள்ளிகளைப் பயன்படுத்தலாம்.",
          tag: "பிரிண்ட் வெகுமதி",
        },
      ],
    },
    orderSection: {
      eyebrow: "பிரிவு 5 • விரைவு ஆர்டர்",
      title: "ஜெராக்ஸ் / பிரிண்டிங் ஆர்டர்",
      subtitle:
        "உங்கள் ஜெராக்ஸ், பிரிண்டிங், ஸ்கேனிங் அல்லது பைண்டிங் ஆர்டரை நேரடியாக அனுப்புங்கள் — மாணவர்களுக்கு Login தேவையில்லை.",
      noLoginBadge: "மாணவர் Login தேவையில்லை",
      servicesTitle: "கிடைக்கும் கடை சேவைகள்",
      workflowTitle: "ஆர்டர் முறை எவ்வாறு செயல்படும்?",
      workflowSteps: [
        "1. உங்கள் பெயர், கல்லூரி பெயர், மொபைல் எண் மற்றும் சேவை வகையைத் தேர்ந்தெடுக்கவும்.",
        "2. பக்கங்களின் எண்ணிக்கை, B&W / Colour, Single / Double Side, Binding மற்றும் Pickup / Delivery தேர்வு செய்யவும்.",
        "3. Google Sheets (Orders தாளில்) சேமிக்கப்படும் தனித்துவமான Order ID மற்றும் WhatsApp தொடர்பு விவரம் கிடைக்கும்.",
      ],
      phase9Note:
        "முன்னோட்ட ஆர்டர் படிவம் (Phase 2 UI): Google Sheets (Orders தாள்) நேரடி சேமிப்பு & Order ID உருவாக்கம் Phase 3 & 9-இல் இணைக்கப்படும்.",
      formTitle: "மாணவர் ஜெராக்ஸ் / பிரிண்டிங் ஆர்டர் படிவம்",
      fields: {
        studentName: "மாணவர் பெயர்",
        collegeName: "கல்லூரி பெயர்",
        mobileNumber: "மொபைல் எண்",
        serviceType: "சேவை வகை",
        pagesCount: "பக்கங்களின் எண்ணிக்கை",
        printColor: "பிரிண்ட் வகை",
        bwOption: "கருப்பு & வெள்ளை (B&W)",
        colourOption: "வண்ணம் (Colour)",
        printSide: "பிரிண்ட் பக்கம்",
        singleSideOption: "ஒரு பக்கம் (Single Side)",
        doubleSideOption: "இரு பக்கம் (Double Side)",
        bindingRequired: "பைண்டிங் தேவையா?",
        deliveryMethod: "பெற்றுக்கொள்ளும் முறை",
        pickupOption: "கடையில் நேரில் (Shop Pickup)",
        deliveryOption: "உள்ளூர் டெலிவரி (கிடைத்தால்)",
        instructions: "கூடுதல் குறிப்புகள்",
        submitBtn: "ஆர்டர் கோரிக்கையைச் சரிபார்",
      },
      validationError:
        "மாணவர் பெயர், கல்லூரி பெயர், சரியான 10 இலக்க மொபைல் எண் மற்றும் பக்கங்களின் எண்ணிக்கை (குறைந்தது 1) ஆகியவற்றை உள்ளிடவும்.",
      previewSubmittedTitle: "ஆர்டர் படிவம் சரிபார்க்கப்பட்டது (UI முன்னோட்டம் மட்டுமே)",
      previewSubmittedDesc:
        "Database இணைப்பு Phase 3 / Phase 9-இல் தொடங்குவதால் இந்த ஆர்டர் இன்னும் Google Sheets-க்கு அனுப்பப்படவில்லை.",
    },
    contactSection: {
      eyebrow: "பிரிவு 6 • தொடர்பு விவரங்கள்",
      title: "SUPER SPEED XEROX கடை தொடர்பு",
      subtitle:
        "தமிழ்நாட்டில் உள்ள எங்கள் கடையை நேரில் அணுகவும் அல்லது மாணவர் ஆர்டர் & உறுப்பினர் சந்தேகங்களுக்குத் தொடர்பு கொள்ளவும்.",
      addressLabel: "கடை முகவரி",
      addressValue: "மெயின் ரோடு, தமிழ்நாடு, இந்தியா (Google Sheets Settings-இல் மாற்றலாம்)",
      phoneLabel: "தொலைபேசி / WhatsApp",
      phoneValue: "+91 98XXX XXXXX (கடை Admin அமைப்பது)",
      hoursLabel: "கடை நேரம்",
      hoursValue: "திங்கள் – சனி: காலை 8:30 – இரவு 9:00 | ஞாயிறு: காலை 9:30 – மதியம் 2:00",
      paymentLabel: "பணம் செலுத்தும் முறை",
      paymentValue: "கவுண்டரில் Cash & UPI (சரிபார்க்கப்படாத ஆன்லைன் பேமெண்ட் கிடையாது)",
    },
    footer: {
      desc: "SUPER SPEED XEROX – Google Sheets & Google Apps Script மூலம் இயங்கும் ஸ்மார்ட் உறுப்பினர் அட்டை & மாணவர் தரவரிசை மேலாண்மை தளம்.",
      publicAccessNote:
        "பொது தளம்: அங்கீகரிக்கப்பட்ட மாணவர் புள்ளிகள் & தரவரிசை பார்வை மட்டுமே. கடை Admin மட்டுமே பதிவுகளைச் சேர்க்கவும் மாற்றவும் முடியும்.",
      adminPortalLink: "தனிப்பட்ட Admin உள்நுழைவு",
      copyright: "SUPER SPEED XEROX • தமிழ்நாடு, இந்தியா • நாணயம்: INR (₹)",
    },
    adminLogin: {
      backHome: "பொது தளத்திற்குத் திரும்பு",
      badge: "தனிப்பட்ட ADMIN பகுதி",
      title: "நிர்வாகி உள்நுழைவு (Admin Login)",
      subtitle:
        "SUPER SPEED XEROX கடை உரிமையாளருக்கு மட்டுமே. பொதுப் பதிவு, மாணவர் உள்நுழைவு மற்றும் ஊழியர் உள்நுழைவு கிடையாது.",
      usernameLabel: "Admin பயனர் பெயர் அல்லது மின்னஞ்சல்",
      usernamePlaceholder: "நிர்வாகி பயனர் பெயர் அல்லது மின்னஞ்சல்",
      passwordLabel: "கடவுச்சொல் (Password)",
      passwordPlaceholder: "நிர்வாகி கடவுச்சொல்",
      submitBtn: "Admin Dashboard-இல் உள்நுழைக",
      securityRulesTitle: "பாதுகாப்பு அமைப்பு",
      securityRules: [
        "ஆரம்பத்தில் ஒரே ஒரு Admin கணக்கு மட்டுமே — பொது Admin பதிவு கிடையாது.",
        "Admin கடவுச்சொல் ஒருபோதும் frontend React/TypeScript கோடில் வைக்கப்படாது.",
        "Google Apps Script Properties மூலம் server-side சரிபார்ப்பு, session காலாவதி மற்றும் அதிக முறை முயற்சி பாதுகாப்புடன் இயங்கும்.",
      ],
      phase5Notice:
        "Phase 1 முன்னோட்டம்: நேரடி Admin உள்நுழைவு மற்றும் Dashboard கட்டுப்பாடுகள் Phase 3 & 5-இல் Google Apps Script மூலம் இணைக்கப்படும்.",
    },
  },
};
