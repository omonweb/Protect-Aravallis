import { ReactNode } from "react";
import { Language } from "./LanguageContext";

export interface PreamblePointItem {
  content: ReactNode;
}

export interface CharterItemData {
  id: number;
  title: string;
  body?: ReactNode;
  introParagraphs?: ReactNode[];
  subLead?: ReactNode;
  subBullets?: ReactNode[];
  paragraphs?: ReactNode[];
}

export interface TranslationDictionary {
  brand: {
    title: string;
    subtitle: string;
  };
  nav: {
    charter: string;
    appeals: string;
    voices: string;
    participate: string;
    coalition: string;
    about: string;
    sendAppeal: string;
    sendClip: string;
    openMenu: string;
    closeMenu: string;
    menuLabel: string;
    deadlineNote: string;
  };
  hero: {
    defaultHeadline: string;
    defaultSubheadline: string;
    appealCta: string;
    clipCta: string;
    voicesCta: string;
    facts: Array<{ label: string; detail: string }>;
  };
  charter: {
    eyebrow: string;
    heading: string;
    subheading: string;
    taglineStrip: string;
    preambleLead: string;
    showAllPoints: (total: number) => string;
    showFewerPoints: string;
    petitionIntro: string;
    closingSignoff: string;
  };
  appeals: {
    heading: string;
    subheading: string;
    toHpcLabel: string;
    ccAravalliLabel: string;
    keepInCc: string;
    copy: string;
    copied: string;
    toCopiedToast: (email: string) => string;
    ccCopiedToast: (email: string) => string;
    openGmail: string;
    openDefaultEmail: string;
    gmailToast: (to: string, cc: string) => string;
    emailToast: (to: string, cc: string) => string;
    prefillDesc: string;
    gmailCopiedBanner: string;
    desktopHelperNote: string;
    previewDraft: string;
    hideDraft: string;
    copyFullDraft: string;
    copiedToClipboard: string;
    draftCopiedToast: string;
    signatureReminderNote: string;
    draftCopiedReminder: string;
    appealSubject: string;
    subjectLabel: string;
    consentNote: string;
    officialLettersHeading: string;
    officialLettersSubheading: string;
    officialLettersCount: (count: number) => string;
    noOfficialLettersTitle: string;
    viewPdf: string;
    savePdf: string;
    pdfDocumentLabel: string;
    inspectSnapshot: string;
    snapshotsHeading: string;
    snapshotsSubheading: string;
    showingCount: (visible: number, total: number) => string;
    showMore: (remaining: number) => string;
    noSnapshotsTitle: string;
    noSnapshotsDesc: string;
    noPublishedNote: string;
  };
  supporters: {
    defaultTitle: string;
    subheading: string;
    countBadge: (count: number) => string;
    searchPlaceholder: string;
    searchAriaLabel: string;
    clearSearch: string;
    colName: string;
    colLocation: string;
    emptyNoData: string;
    emptyNoMatches: (query: string) => string;
    previousPage: string;
    nextPage: string;
    pageIndicator: (page: number, totalPages: number) => string;
    showingRange: (start: number, end: number, total: number) => string;
  };
  voices: {
    heading: string;
    subheading: string;
    verifiedBadge: (count: number) => string;
    allRegion: string;
    showMore: (remaining: number) => string;
    emptyTitle: string;
    emptyDesc: string;
    noClipsDesc: string;
    tapToPlay: string;
  };
  participate: {
    heading: string;
    subheading: string;
    step1Tag: string;
    step1Title: string;
    step1Desc: string;
    postersComingSoon: string;
    viewSavePoster: string;
    step2Tag: string;
    step2Title: string;
    step2Desc: string;
    androidCardTitle: string;
    iosCardTitle: string;
    videoStampBadge: string;
    openGooglePlay: string;
    openAppStore: string;
    androidSearchFallback: string;
    iosSearchFallback: string;
    gpsLockLabel: string;
    gpsLockNotice: string;
    demoHeader: string;
    tapToPlayDemo: string;
    step3Tag: string;
    step3Title: string;
    step3Desc: string;
    whatsappPreLabel: string;
    defaultWhatsappTemplate: string;
    copyMessage: string;
    messageCopiedToast: string;
    sendWhatsappBtn: string;
    openWhatsappWeb: string;
    qrModalTitle: string;
    qrModalDesc: string;
    whatsappNumberLabel: string;
    consentText: string;
    qrPrompt: string;
    whatsappUpdatingSoon: string;
  };
  coalition: {
    heading: string;
    countLabel: (count: number) => string;
    emptyNote: string;
  };
  footer: {
    aboutHeading: string;
    aboutText: string;
    quickLinksHeading: string;
    contactsHeading: string;
    hpcEmailLabel: string;
    appealsDeskLabel: string;
    sendAppealCta: string;
    whatsappDeskLabel: string;
    socialHeading: string;
    instagramAria: string;
    xAria: string;
    copyright: string;
    subline: string;
  };
  modals: {
    appealInspect: (name: string) => string;
    resetZoom: string;
    zoomIn: string;
    redactedLabel: string;
    samplePosterTitle: string;
    downloadPdf: string;
    downloadPng: string;
    downloadNotice: (format: string, title: string) => string;
  };
}

export const TRANSLATIONS: Record<Language, TranslationDictionary> = {
  en: {
    brand: {
      title: "Protect the Aravallis",
      subtitle: "Aravalli Biosphere Reserve",
    },
    nav: {
      charter: "Charter",
      appeals: "Appeals & Letters",
      voices: "Citizen Voices",
      participate: "Participate",
      coalition: "Coalition",
      about: "About",
      sendAppeal: "Send Appeal",
      sendClip: "Send 10s Clip",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      menuLabel: "Mobile navigation menu",
      deadlineNote: "Supreme Court Report Deadline: November 30, 2026",
    },
    hero: {
      defaultHeadline: "Protect the Aravallis for future generations.",
      defaultSubheadline:
        "Spanning over 64 districts across Delhi, Haryana, Rajasthan, and Gujarat—with outliers in UP and MP—the Aravallis shelter 15–20 forest types, shield northern India from desertification, and recharge vital aquifers and rivers. Stand with citizens and civic organisations urging the SC-appointed High-Powered Committee to adopt 12 non-negotiable protections.",
      appealCta: "Send Appeal to the HPC",
      clipCta: "Send 10s Geotagged Clip",
      voicesCta: "Watch Citizen Voices",
      facts: [
        {
          label: "64+ Districts · Lakhs of Low Hills",
          detail:
            "Across Delhi, Haryana, Rajasthan, Gujarat, UP & MP—including lakhs of hills under 30m and thousands under 100m",
        },
        {
          label: "Mining 5–10x Beyond Leases",
          detail:
            "Haphazard mining, unchecked real estate, and exclusionary 40% canopy cutoffs threaten aquifers, lakes & health",
        },
        {
          label: "12 Non-Negotiable Protections",
          detail:
            "No height cutoff, No-Go zones, 0.5% NCZ cap, cumulative EIA, PESA consent & 70% DMFT for impacted villages",
        },
      ],
    },
    charter: {
      eyebrow: "CITIZENS' CHARTER · 12 NON-NEGOTIABLE REQUIREMENTS",
      heading: "Charter: Protect the Aravallis",
      subheading:
        "Non-negotiable requirements for conserving and protecting the Aravallis for future generations — addressed to the SC-appointed High-Powered Committee (HPC).",
      taglineStrip:
        "अरावली है तो हम हैं · Aravalli Hai to Ham Hai — We are because they are. We owe our existence to the Aravallis.",
      preambleLead: "Whereas the Aravallis:",
      showAllPoints: (total: number) => `Read all ${total} points`,
      showFewerPoints: "Show fewer",
      petitionIntro:
        "We, concerned citizens, communities, and civic organisations across Delhi, Haryana, Rajasthan, Gujarat, and outliers in UP and MP, place before the SC-Appointed High-Powered Committee for the Aravalli Hills the following 12 non-negotiable requirements:",
      closingSignoff:
        "Submitted on behalf of concerned citizens, communities, and civic organisations across Delhi, Haryana, Rajasthan, Gujarat, and UP/MP standing together to protect the Aravalli landscape.",
    },
    appeals: {
      heading: "Appeals & Letters",
      subheading:
        "Send your appeal to the SC-appointed High-Powered Committee (HPC).",
      toHpcLabel: "TO · HIGH-POWERED COMMITTEE (HPC)",
      ccAravalliLabel: "CC · SAVE ARAVALLI",
      keepInCc: "KEEP IN CC",
      copy: "Copy",
      copied: "Copied",
      toCopiedToast: (email: string) => `Copied HPC email: ${email}`,
      ccCopiedToast: (email: string) => `Copied Save Aravalli CC email: ${email}`,
      openGmail: "Copy Appeal & Open Gmail",
      openDefaultEmail: "Open Pre-Filled in Mail App",
      gmailToast: (to: string, cc: string) =>
        `Appeal copied to clipboard & Gmail opened: To (${to}), CC (${cc}).`,
      emailToast: (to: string, cc: string) =>
        `Pre-filled in Mail App: To (${to}), CC (${cc}) & Draft ready.`,
      prefillDesc:
        "Tapping above automatically pre-fills To, CC, Subject, and the appeal draft — just add your name and hit Send.",
      gmailCopiedBanner:
        "Full appeal copied to your clipboard. In the Gmail tab that just opened, click the message area, press Ctrl+V (or Cmd+V on Mac) to paste, and hit Send.",
      desktopHelperNote:
        "Appeal text copies automatically, just press Ctrl+V in Gmail to paste.",
      previewDraft: "Preview Draft Letter",
      hideDraft: "Hide Draft Letter",
      copyFullDraft: "Copy Full Appeal Text",
      copiedToClipboard: "Copied to Clipboard",
      draftCopiedToast:
        "Draft copied — before sending, add your Name, City, and State/Country.",
      signatureReminderNote:
        "Before sending, add your Name, City, and State/Country.",
      draftCopiedReminder:
        "Draft copied — before sending, remember to add your Name, City, and State/Country.",
      appealSubject:
        "NON-NEGOTIABLE REQUIREMENTS FOR CONSERVING AND PROTECTING ARAVALLIS FOR FUTURE GENERATIONS",
      subjectLabel: "Subject:",
      consentNote:
        "Keeping CC lets us list your Name and masked email (e.g. al***a@domain.com) in the supporter directory below.",
      officialLettersHeading: "Official Letters",
      officialLettersSubheading: "Official submissions to the HPC.",
      officialLettersCount: (count: number) =>
        `${count} official ${count === 1 ? "letter" : "letters"} published`,
      noOfficialLettersTitle: "No Official Letters Published Yet",
      viewPdf: "View",
      savePdf: "Save",
      pdfDocumentLabel: "PDF Document",
      inspectSnapshot: "Inspect",
      snapshotsHeading: "Citizen Appeals",
      snapshotsSubheading: "Citizen submissions to the HPC.",
      showingCount: (visible: number, total: number) =>
        `Showing ${visible} of ${total} citizen appeals.`,
      showMore: (remaining: number) => `Show More (${remaining} Remaining)`,
      noSnapshotsTitle: "No Citizen Appeals Published Yet",
      noSnapshotsDesc:
        "Send your appeal to the HPC with us in CC to have your redacted submission published.",
      noPublishedNote: "Submitted citizen appeals will appear here once published.",
    },
    supporters: {
      defaultTitle: "Citizens Supporting the Aravallis",
      subheading: "Public directory of citizens standing together for the Aravallis.",
      countBadge: (count: number) => `${count} ${count === 1 ? "Supporter" : "Supporters"}`,
      searchPlaceholder: "Search name or email...",
      searchAriaLabel: "Search supporters directory",
      clearSearch: "Clear search",
      colName: "Name",
      colLocation: "Location",
      emptyNoData: "Supporters directory will appear here once published.",
      emptyNoMatches: (query: string) => `No supporters found matching "${query}".`,
      previousPage: "Previous",
      nextPage: "Next",
      pageIndicator: (page: number, totalPages: number) =>
        `Page ${page} of ${totalPages}`,
      showingRange: (start: number, end: number, total: number) =>
        `Showing ${start}–${end} of ${total}`,
    },
    voices: {
      heading: "Geotagged Public Voices",
      subheading:
        "Select any vertical clip to open the player. Real citizen dispatches from across the Aravalli Biosphere Reserve.",
      verifiedBadge: (count: number) => `Verified Citizen Clips · ${count} Regions`,
      allRegion: "All",
      showMore: (remaining: number) => `Show More (${remaining} Remaining)`,
      emptyTitle: "No Videos Found",
      emptyDesc: "No verified recordings published for this region yet.",
      noClipsDesc:
        "No citizen clips published yet. Be the first to share a 10-second geotagged clip.",
      tapToPlay: "Tap to play",
    },
    participate: {
      heading: "Add Your 10-Second Geotagged Voice",
      subheading:
        "Three steps from phone to public record. We urge you to send your submissions through whatsapp just with a single click.",
      step1Tag: "Step 1",
      step1Title: "Sample Posters",
      step1Desc:
        "Download and print a poster or hold it up on your phone/tablet while recording your clip.",
      postersComingSoon: "Sample posters coming soon.",
      viewSavePoster: "View / Save",
      step2Tag: "Step 2",
      step2Title: "Record a 10s Geotagged Video",
      step2Desc:
        "Use a free timestamp camera app so your coordinates and city are stamped directly on the video.",
      androidCardTitle: "Android / Play Store",
      iosCardTitle: "iOS / App Store",
      videoStampBadge: "Video Stamp",
      openGooglePlay: "Open on Google Play",
      openAppStore: "Open on App Store",
      androidSearchFallback:
        'If the link does not open, search Google Play for "GPS Map Camera Lite: Geo Stamp" (or "GPS Map Camera Lite").',
      iosSearchFallback:
        'If the link does not open, search the App Store for "GPS Map Camera 2026: Geotag" (or "GPS Map Camera").',
      gpsLockLabel: "GPS Lock:",
      gpsLockNotice:
        "Allow Location/GPS access when prompted and wait 3 seconds for your city and coordinates to appear on screen before pressing Record.",
      demoHeader: "Watch how it's done (10s demo videos)",
      tapToPlayDemo: "Tap to play",
      step3Tag: "Step 3",
      step3Title: "Send via WhatsApp",
      step3Desc:
        "WhatsApp submission for your 10 second clips to show your support. We will verify your recordings and publish them to the Citizen Voices archive.",
      whatsappPreLabel: "Pre-filled WhatsApp message",
      defaultWhatsappTemplate:
        "Hi, sharing my geotagged 10-second Protect the Aravallis video. Name: ___, City: ___",
      copyMessage: "Copy Message",
      messageCopiedToast: "Pre-filled WhatsApp message copied to clipboard.",
      sendWhatsappBtn: "Send 10s Clip on WhatsApp",
      openWhatsappWeb: "Open WhatsApp Web",
      qrModalTitle: "Scan to Send 10s Clip on WhatsApp",
      qrModalDesc:
        "Point your phone camera at this QR code to open WhatsApp with the pre-filled campaign message.",
      whatsappNumberLabel: "WhatsApp Campaign Number",
      consentText:
        "Include your Name & City. By sending a clip, you consent to it being featured publicly in this archive.",
      qrPrompt: "On a laptop? Scan to open WhatsApp on your phone",
      whatsappUpdatingSoon: "WhatsApp clip submission number will be updated soon.",
    },
    coalition: {
      heading: "Associated NGOs & Organisations",
      countLabel: (count: number) => `${count} organisations on record`,
      emptyNote: "Endorsing organisations list updating soon.",
    },
    footer: {
      aboutHeading: "Protect the Aravallis",
      aboutText:
        "Protect the Aravallis is an independent citizen documentation archive created ahead of the SC-appointed High-Powered Committee (HPC) report for the Aravalli Hills. We publish official endorsed letters, archive formal citizen appeals to the HPC, and share geotagged 10-second recordings from residents across Delhi, Haryana, Rajasthan, Gujarat, and outliers in UP & MP to safeguard the Aravalli Biosphere Reserve.",
      quickLinksHeading: "Campaign Sections",
      contactsHeading: "HPC & Appeals Contact",
      hpcEmailLabel: "High-Powered Committee (HPC)",
      appealsDeskLabel: "Appeals CC Desk",
      sendAppealCta: "Send Appeal to the HPC",
      whatsappDeskLabel: "WhatsApp Campaign Desk",
      socialHeading: "Official Channels",
      instagramAria: "Follow Protect the Aravallis on Instagram",
      xAria: "Follow Protect the Aravallis on X",
      copyright: "© 2026 Protect the Aravallis Citizen Archive · Non-commercial initiative",
      subline: "For the Citizens.",
    },
    modals: {
      appealInspect: (title: string) => `Previewing ${title}`,
      resetZoom: "Reset (100%)",
      zoomIn: "Zoom (150%)",
      redactedLabel: "Redacted appeal snapshot",
      samplePosterTitle: "Sample Campaign Poster",
      downloadPdf: "Download PDF",
      downloadPng: "Download Image",
      downloadNotice: (format: string, title: string) => `Downloading ${format}: ${title}`,
    },
  },
  hi: {
    brand: {
      title: "अरावली बचाओ",
      subtitle: "अरावली बायोस्फीयर रिजर्व",
    },
    nav: {
      charter: "चार्टर",
      appeals: "अपीलें और पत्र",
      voices: "नागरिक आवाजें",
      participate: "सहयोग करें",
      coalition: "सहयोगी संगठन",
      about: "परिचय",
      sendAppeal: "अपील भेजें",
      sendClip: "10 से. वीडियो",
      openMenu: "मेनू खोलें",
      closeMenu: "मेनू बंद करें",
      menuLabel: "मोबाइल नेविगेशन मेनू",
      deadlineNote: "सुप्रीम कोर्ट रिपोर्ट समय-सीमा: 30 नवंबर 2026",
    },
    hero: {
      defaultHeadline: "अरावली को आने वाली पीढ़ियों के लिए सुरक्षित रखें।",
      defaultSubheadline:
        "दिल्ली, हरियाणा, राजस्थान और गुजरात के 64 से अधिक जिलों (यूपी व एमपी के हिस्सों सहित) में फैली अरावली 15–20 वन प्रकारों का आश्रय है, उत्तर भारत को मरुस्थलीकरण से बचाती है और महत्वपूर्ण जलभृतों व नदियों को पुनर्भरित करती है। सुप्रीम कोर्ट द्वारा नियुक्त उच्चाधिकार प्राप्त समिति (HPC) से 12 गैर-समझौता सुरक्षा मानकों को अपनाने की मांग कर रहे नागरिकों व संगठनों के साथ जुड़ें।",
      appealCta: "HPC को नागरिक अपील भेजें",
      clipCta: "10 से. जियोटैग्ड वीडियो भेजें",
      voicesCta: "नागरिक आवाजें देखें",
      facts: [
        {
          label: "64+ जिले · लाखों छोटी पहाड़ियाँ",
          detail:
            "दिल्ली, हरियाणा, राजस्थान, गुजरात, यूपी व एमपी में—30 मी. से कम की लाखों व 100 मी. से कम की हजारों पहाड़ियाँ",
        },
        {
          label: "पट्टे से 5–10 गुना अधिक खनन",
          detail:
            "अव्यवस्थित खनन, अनियंत्रित रियल एस्टेट और 40% कैनोपी जैसी बहिष्कारकारी सीमाओं से जल, झीलों व स्वास्थ्य पर संकट",
        },
        {
          label: "12 गैर-समझौता सुरक्षा मानक",
          detail:
            "ऊंचाई सीमा नहीं, नो-गो क्षेत्र, 0.5% NCZ सीमा, संचयी EIA, पेसा सहमति व प्रभावित गांवों के लिए 70% DMFT",
        },
      ],
    },
    charter: {
      eyebrow: "नागरिक चार्टर · 12 गैर-समझौता आवश्यकताएं",
      heading: "चार्टर: अरावली का संरक्षण",
      subheading:
        "भविष्य की पीढ़ियों के लिए अरावली के संरक्षण व सुरक्षा की गैर-समझौता आवश्यकताएं — सुप्रीम कोर्ट द्वारा नियुक्त उच्चाधिकार प्राप्त समिति (HPC) को संबोधित।",
      taglineStrip:
        "अरावली है तो हम हैं · Aravalli Hai to Ham Hai — हम हैं क्योंकि वे हैं। हमारा अस्तित्व अरावली की देन है।",
      preambleLead: "चूँकि अरावली:",
      showAllPoints: (total: number) => `सभी ${total} बिंदु पढ़ें`,
      showFewerPoints: "कम दिखाएं",
      petitionIntro:
        "हम, दिल्ली, हरियाणा, राजस्थान, गुजरात तथा यूपी व एमपी के अरावली क्षेत्रों के चिंतित नागरिक, समुदाय और नागरिक संगठन, सुप्रीम कोर्ट द्वारा नियुक्त उच्चाधिकार प्राप्त समिति (HPC) के समक्ष निम्नलिखित 12 गैर-समझौता आवश्यकताएं प्रस्तुत करते हैं:",
      closingSignoff:
        "अरावली परिदृश्य की रक्षा में एकजुट दिल्ली, हरियाणा, राजस्थान, गुजरात और यूपी/एमपी के चिंतित नागरिकों, समुदायों और नागरिक संगठनों की ओर से प्रस्तुत।",
    },
    appeals: {
      heading: "अपीलें और पत्र",
      subheading:
        "सुप्रीम कोर्ट द्वारा नियुक्त उच्चाधिकार प्राप्त समिति (HPC) को अपनी अपील भेजें।",
      toHpcLabel: "प्रति · उच्चाधिकार प्राप्त समिति (HPC)",
      ccAravalliLabel: "प्रतिलिपि (CC) · अरावली बचाओ",
      keepInCc: "CC में अवश्य रखें",
      copy: "कॉपी",
      copied: "कॉपी हो गया",
      toCopiedToast: (email: string) => `HPC ईमेल कॉपी हुआ: ${email}`,
      ccCopiedToast: (email: string) => `अरावली बचाओ CC ईमेल कॉपी हुआ: ${email}`,
      openGmail: "अपील कॉपी करें व जीमेल खोलें",
      openDefaultEmail: "मेल ऐप में तैयार ड्राफ्ट खोलें",
      gmailToast: (to: string, cc: string) =>
        `अपील क्लिपबोर्ड पर कॉपी हो गई व जीमेल खुला: To (${to}), CC (${cc})।`,
      emailToast: (to: string, cc: string) =>
        `मेल ऐप में तैयार: To (${to}), CC (${cc}) और अपील ड्राफ्ट तैयार है।`,
      prefillDesc:
        "ऊपर टैप करने से आपके मेल ऐप में To, CC, Subject और अपील ड्राफ्ट स्वतः भर जाता है — बस अपना नाम जोड़ें और भेजें।",
      gmailCopiedBanner:
        "पूरी अपील आपके क्लिपबोर्ड पर कॉपी हो गई है। अभी खुले जीमेल टैब में संदेश क्षेत्र पर क्लिक करें, पेस्ट करने के लिए Ctrl+V (या Mac पर Cmd+V) दबाएं, और Send पर क्लिक करें।",
      desktopHelperNote:
        "अपील का टेक्स्ट अपने आप कॉपी हो जाता है, बस Gmail में पेस्ट करने के लिए Ctrl+V दबाएँ।",
      previewDraft: "ड्राफ्ट पत्र देखें",
      hideDraft: "ड्राफ्ट पत्र छिपाएं",
      copyFullDraft: "पूरा अपील टेक्स्ट कॉपी करें",
      copiedToClipboard: "क्लिपबोर्ड पर कॉपी हो गया",
      draftCopiedToast:
        "ड्राफ्ट कॉपी हो गया — भेजने से पहले अपना नाम, शहर और राज्य/देश जोड़ना न भूलें।",
      signatureReminderNote:
        "भेजने से पहले अपना नाम, शहर और राज्य/देश जोड़ना न भूलें।",
      draftCopiedReminder:
        "ड्राफ्ट कॉपी हो गया — भेजने से पहले अपना नाम, शहर और राज्य/देश जोड़ना न भूलें।",
      appealSubject:
        "NON-NEGOTIABLE REQUIREMENTS FOR CONSERVING AND PROTECTING ARAVALLIS FOR FUTURE GENERATIONS",
      subjectLabel: "विषय:",
      consentNote:
        "CC रखने से आपका नाम और मास्क किया गया ईमेल (जैसे al***a@domain.com) नीचे समर्थक सूची में दिखाया जा सकेगा।",
      officialLettersHeading: "आधिकारिक पत्र",
      officialLettersSubheading: "एचपीसी को आधिकारिक पत्र।",
      officialLettersCount: (count: number) => `${count} आधिकारिक पत्र प्रकाशित`,
      noOfficialLettersTitle: "अभी तक कोई आधिकारिक पत्र प्रकाशित नहीं हुआ है",
      viewPdf: "देखें",
      savePdf: "सेव",
      pdfDocumentLabel: "PDF दस्तावेज",
      inspectSnapshot: "बड़ा करें",
      snapshotsHeading: "नागरिक अपीलें",
      snapshotsSubheading: "एचपीसी को नागरिक अपीलें।",
      showingCount: (visible: number, total: number) =>
        `${total} में से ${visible} नागरिक अपीलें दिखाई जा रही हैं।`,
      showMore: (remaining: number) => `और अपीलें देखें (${remaining} शेष)`,
      noSnapshotsTitle: "अभी तक कोई नागरिक अपील प्रकाशित नहीं हुई है",
      noSnapshotsDesc:
        "अपनी अपील HPC को हमें CC में रखकर भेजें ताकि आपकी संपादित अपील प्रकाशित हो सके।",
      noPublishedNote: "प्रस्तुत नागरिक अपीलें प्रकाशित होने के बाद यहाँ दिखाई देंगी।",
    },
    supporters: {
      defaultTitle: "अरावली का समर्थन करने वाले नागरिक",
      subheading: "अरावली के संरक्षण के लिए एकजुट नागरिकों की सार्वजनिक सूची।",
      countBadge: (count: number) => `${count} समर्थक`,
      searchPlaceholder: "नाम या ईमेल खोजें...",
      searchAriaLabel: "समर्थक सूची खोजें",
      clearSearch: "खोज साफ़ करें",
      colName: "नाम",
      colLocation: "स्थान",
      emptyNoData: "समर्थकों की सूची प्रकाशित होने के बाद यहाँ दिखाई देगी।",
      emptyNoMatches: (query: string) => `"${query}" से मेल खाने वाला कोई समर्थक नहीं मिला।`,
      previousPage: "पिछला",
      nextPage: "अगला",
      pageIndicator: (page: number, totalPages: number) =>
        `पृष्ठ ${page} / ${totalPages}`,
      showingRange: (start: number, end: number, total: number) =>
        `${total} में से ${start}–${end}`,
    },
    voices: {
      heading: "जियोटैग्ड नागरिक आवाजें",
      subheading:
        "वीडियो देखने के लिए क्लिक करें। अरावली बायोस्फीयर रिजर्व के धरातल से सीधी नागरिक आवाजें।",
      verifiedBadge: (count: number) => `सत्यापित नागरिक वीडियो · ${count} क्षेत्र`,
      allRegion: "सभी",
      showMore: (remaining: number) => `और वीडियो देखें (${remaining} शेष)`,
      emptyTitle: "कोई वीडियो नहीं मिला",
      emptyDesc: "इस क्षेत्र के लिए अभी कोई सत्यापित रिकॉर्डिंग प्रकाशित नहीं हुई है।",
      noClipsDesc:
        "अभी तक कोई नागरिक वीडियो प्रकाशित नहीं हुआ है। 10-सेकंड का जियोटैग्ड वीडियो साझा करने वाले पहले व्यक्ति बनें।",
      tapToPlay: "चलाने के लिए टैप करें",
    },
    participate: {
      heading: "अपनी 10-सेकंड की जियोटैग्ड आवाज जोड़ें",
      subheading:
        "मोबाइल से सार्वजनिक रिकॉर्ड तक तीन आसान कदम। हमारा आपसे आग्रह है कि बस एक क्लिक से अपनी प्रविष्टियाँ व्हाट्सएप के माध्यम से भेजें।",
      step1Tag: "चरण 1",
      step1Title: "अभियान पोस्टर",
      step1Desc:
        "पोस्टर डाउनलोड कर प्रिंट करें या वीडियो रिकॉर्ड करते समय इसे फोन/टैबलेट पर प्रदर्शित करें।",
      postersComingSoon: "अभियान पोस्टर जल्द ही उपलब्ध होंगे।",
      viewSavePoster: "देखें / सहेजें",
      step2Tag: "चरण 2",
      step2Title: "10 से. जियोटैग्ड वीडियो बनाएं",
      step2Desc:
        "मुफ्त टाइमस्टैम्प कैमरा ऐप का उपयोग करें ताकि आपके निर्देशांक (coordinates) और शहर का नाम वीडियो पर दर्ज हो सके।",
      androidCardTitle: "Android / Play Store",
      iosCardTitle: "iOS / App Store",
      videoStampBadge: "वीडियो स्टैम्प",
      openGooglePlay: "Google Play पर खोलें",
      openAppStore: "App Store पर खोलें",
      androidSearchFallback:
        'यदि लिंक न खुले, तो Google Play पर "GPS Map Camera Lite: Geo Stamp" (या "GPS Map Camera Lite") खोजें।',
      iosSearchFallback:
        'यदि लिंक न खुले, तो App Store पर "GPS Map Camera 2026: Geotag" (या "GPS Map Camera") खोजें।',
      gpsLockLabel: "जीपीएस लॉक:",
      gpsLockNotice:
        "स्थान/GPS अनुमति दें और रिकॉर्डिंग शुरू करने से पहले स्क्रीन पर अपने शहर व निर्देशांक आने तक 3 सेकंड प्रतीक्षा करें।",
      demoHeader: "देखें कि इसे कैसे रिकॉर्ड करें (10 से. डेमो वीडियो)",
      tapToPlayDemo: "चलाने के लिए टैप करें",
      step3Tag: "चरण 3",
      step3Title: "व्हाट्सएप पर भेजें",
      step3Desc:
        "अपना समर्थन दिखाने के लिए अपने 10-सेकंड के वीडियो व्हाट्सएप के माध्यम से भेजें। हम आपकी रिकॉर्डिंग को सत्यापित करेंगे और उन्हें नागरिक आवाजें संग्रह में प्रकाशित करेंगे।",
      whatsappPreLabel: "तैयार व्हाट्सएप संदेश",
      defaultWhatsappTemplate:
        "Hi, sharing my geotagged 10-second Protect the Aravallis video. Name: ___, City: ___",
      copyMessage: "संदेश कॉपी करें",
      messageCopiedToast: "तैयार व्हाट्सएप संदेश क्लिपबोर्ड पर कॉपी हो गया।",
      sendWhatsappBtn: "व्हाट्सएप पर 10 से. वीडियो भेजें",
      openWhatsappWeb: "व्हाट्सएप वेब खोलें",
      qrModalTitle: "व्हाट्सएप पर 10 से. वीडियो भेजने के लिए स्कैन करें",
      qrModalDesc:
        "पहले से तैयार अभियान संदेश के साथ व्हाट्सएप खोलने के लिए अपने फोन के कैमरे से इस QR कोड को स्कैन करें।",
      whatsappNumberLabel: "व्हाट्सएप अभियान नंबर",
      consentText:
        "अपना नाम और शहर अवश्य लिखें। वीडियो भेजकर आप इसे इस सार्वजनिक संग्रह में प्रदर्शित करने की सहमति देते हैं।",
      qrPrompt: "लैपटॉप पर हैं? फोन से स्कैन कर व्हाट्सएप खोलें",
      whatsappUpdatingSoon: "व्हाट्सएप क्लिप भेजने का नंबर जल्द ही अपडेट किया जाएगा।",
    },
    coalition: {
      heading: "सहयोगी नागरिक संगठन व संस्थाएं",
      countLabel: (count: number) => `${count} संगठन दर्ज`,
      emptyNote: "समर्थन करने वाले संगठनों की सूची शीघ्र ही अपडेट की जा रही है।",
    },
    footer: {
      aboutHeading: "प्रोटेक्ट द अरावलीज़",
      aboutText:
        "प्रोटेक्ट द अरावलीज़ अरावली पहाड़ियों के लिए सुप्रीम कोर्ट द्वारा नियुक्त उच्चाधिकार प्राप्त समिति (HPC) की रिपोर्ट से पहले तैयार किया गया एक स्वतंत्र नागरिक दस्तावेजीकरण संग्रह है। हम आधिकारिक समर्थित पत्र और HPC को भेजी गई औपचारिक नागरिक अपीलें प्रकाशित करते हैं, तथा अरावली बायोस्फीयर रिजर्व के संरक्षण के लिए दिल्ली, हरियाणा, राजस्थान, गुजरात और यूपी व एमपी के निवासियों की जियोटैग्ड 10-सेकंड की रिकॉर्डिंग्स साझा करते हैं।",
      quickLinksHeading: "अभियान अनुभाग",
      contactsHeading: "HPC व अपील संपर्क",
      hpcEmailLabel: "उच्चाधिकार प्राप्त समिति (HPC)",
      appealsDeskLabel: "अपील सीसी डेस्क",
      sendAppealCta: "HPC को नागरिक अपील भेजें",
      whatsappDeskLabel: "व्हाट्सएप अभियान डेस्क",
      socialHeading: "आधिकारिक चैनल",
      instagramAria: "इंस्टाग्राम पर अरावली बचाओ को फॉलो करें",
      xAria: "X पर अरावली बचाओ को फॉलो करें",
      copyright: "© 2026 प्रोटेक्ट द अरावलीज़ नागरिक अभिलेखागार · गैर-व्यावसायिक पहल",
      subline: "नागरिकों के लिए।",
    },
    modals: {
      appealInspect: (title: string) => `${title} का पूर्वावलोकन`,
      resetZoom: "रीसेट (100%)",
      zoomIn: "बड़ा करें (150%)",
      redactedLabel: "संपादित नागरिक अपील",
      samplePosterTitle: "अभियान पोस्टर नमूना",
      downloadPdf: "PDF डाउनलोड करें",
      downloadPng: "इमेज डाउनलोड करें",
      downloadNotice: (format: string, title: string) => `${format} डाउनलोड हो रहा है: ${title}`,
    },
  },
};

export const CHARTER_PREAMBLE_EN: PreamblePointItem[] = [
  {
    content: (
      <>
        Have always been a part of who we are, our home, the land of our ancestors, and our eternal guardians.
      </>
    ),
  },
  {
    content: (
      <>
        Are the lifeline for communities and are home to{" "}
        <strong className="font-semibold text-[#181E1A]">thousands of species</strong>{" "}
        of plants, animals, birds, insects, and reptiles that have co-evolved over millions of years.
      </>
    ),
  },
  {
    content: (
      <>
        Form a living biosphere that is home to{" "}
        <strong className="font-semibold text-[#181E1A]">thousands of foothill communities</strong>{" "}
        who depend on them for physical, economic, and spiritual sustenance.
      </>
    ),
  },
  {
    content: (
      <>
        Have witnessed the evolution of a diversity of cultures and belief systems including music, food, attire, languages, herbal medicine, and local wisdom.
      </>
    ),
  },
  {
    content: (
      <>
        Shield{" "}
        <strong className="font-semibold text-[#181E1A]">
          East Rajasthan, Delhi NCR, and the Indo-Gangetic plain from hot desert winds and desertification
        </strong>
        .
      </>
    ),
  },
  {
    content: (
      <>
        Host{" "}
        <strong className="font-semibold text-[#181E1A]">15–20 dry deciduous and thorn forest types and sub-types</strong>{" "}
        across notified and deemed forests—even where crown cover is naturally below 40%.
      </>
    ),
  },
  {
    content: (
      <>
        Provide critical{" "}
        <strong className="font-semibold text-[#181E1A]">ecosystem services</strong>{" "}
        — aquifer recharge, sustaining rivers, streams, foothill lakes (such as Galta Talab and Sambhar Lake), sacred groves, desertification control, grazing, fodder, and agriculture.
      </>
    ),
  },
  {
    content: (
      <>
        Include{" "}
        <strong className="font-semibold text-[#181E1A]">
          critical drinking water and irrigation catchments
        </strong>{" "}
        — such as the Banas, Khari, and Dai rivers feeding Bisalpur Dam and the Girijan river feeding Boochara Dam — sustaining cities, towns, and villages.
      </>
    ),
  },
  {
    content: (
      <>
        Are in an existential crisis from haphazard mining (whose footprint is{" "}
        <strong className="font-semibold text-[#181E1A]">5–10 times beyond official lease areas</strong>
        ), causing silicosis, TB, asthma, cracked homes and schools, water depletion, dust, and broken roads.
      </>
    ),
  },
  {
    content: (
      <>
        Face severe encroachment from{" "}
        <strong className="font-semibold text-[#181E1A]">
          unchecked real estate and urbanization
        </strong>{" "}
        — including illegal farmhouses and resorts around Delhi NCR, Jaipur, and Udaipur — and exclusionary deemed-forest thresholds.
      </>
    ),
  },
  {
    content: (
      <>
        Suffer from{" "}
        <strong className="font-semibold text-[#181E1A]">undemocratic governance</strong>{" "}
        at the expense of citizens, including violations of Gram Sabha consent in{" "}
        <strong className="font-semibold text-[#181E1A]">Schedule 5 areas</strong>.
      </>
    ),
  },
  {
    content: (
      <>
        Span{" "}
        <strong className="font-semibold text-[#181E1A]">over 64 districts</strong>{" "}
        across Delhi, Haryana, Rajasthan, and Gujarat, with outliers in UP and MP.
      </>
    ),
  },
  {
    content: (
      <>
        Include{" "}
        <strong className="font-semibold text-[#181E1A]">
          lakhs of low hills under 30m (100 ft)
        </strong>{" "}
        relative height that are equally vital ecologically and must be identified and protected.
      </>
    ),
  },
  {
    content: (
      <>
        Also include{" "}
        <strong className="font-semibold text-[#181E1A]">
          thousands of hills between 30m and 100m
        </strong>{" "}
        relative height and higher.
      </>
    ),
  },
];

export const CHARTER_PREAMBLE_HI: PreamblePointItem[] = [
  {
    content: (
      <>
        हमेशा से हमारी पहचान, हमारा घर, हमारे पूर्वजों की भूमि और हमारी शाश्वत रक्षक रही हैं।
      </>
    ),
  },
  {
    content: (
      <>
        समुदायों की जीवनरेखा हैं और पेड़-पौधों, पशुओं, पक्षियों, कीटों व सरीसृपों की{" "}
        <strong className="font-semibold text-[#181E1A]">हजारों प्रजातियों</strong> का घर हैं जो लाखों वर्षों में साथ-साथ विकसित हुई हैं।
      </>
    ),
  },
  {
    content: (
      <>
        एक जीवंत जीवमंडल हैं जो तलहटी में बसे{" "}
        <strong className="font-semibold text-[#181E1A]">हजारों समुदायों</strong> का घर हैं जो शारीरिक, आर्थिक और आध्यात्मिक पोषण के लिए इन पर निर्भर हैं।
      </>
    ),
  },
  {
    content: (
      <>
        संगीत, भोजन, वेशभूषा, भाषाओं, जड़ी-बूटी चिकित्सा और स्थानीय ज्ञान सहित विविध संस्कृतियों और आस्था प्रणालियों के विकास की साक्षी रही हैं।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">
          पूर्वी राजस्थान, दिल्ली एनसीआर और गंगा-सिंधु के मैदान को गर्म रेगिस्तानी हवाओं और मरुस्थलीकरण से बचाती
        </strong>{" "}
        हैं।
      </>
    ),
  },
  {
    content: (
      <>
        अधिसूचित और डीम्ड वनों में{" "}
        <strong className="font-semibold text-[#181E1A]">15–20 शुष्क पर्णपाती और कांटेदार वन प्रकारों/उप-प्रकारों</strong>{" "}
        को आश्रय देती हैं—भले ही वहां प्राकृतिक क्राउन कवर 40% से कम हो।
      </>
    ),
  },
  {
    content: (
      <>
        महत्वपूर्ण{" "}
        <strong className="font-semibold text-[#181E1A]">पारिस्थितिकी सेवाएं</strong>{" "}
        प्रदान करती हैं – भूजल पुनर्भरण, नदियों, धाराओं, तलहटी झीलों (जैसे गलता तालाब और सांभर झील), पवित्र उपवनों को बनाए रखना, मरुस्थलीकरण नियंत्रण, चराई, चारा और कृषि।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">
          महत्वपूर्ण पेयजल व सिंचाई जलग्रहण क्षेत्रों
        </strong>{" "}
        को समाहित करती हैं — जैसे बीसलपुर बांध को भरने वाली बनास, खारी व डाई नदियाँ और बूचारा बांध को भरने वाली गिरिजन नदी — जो शहरों, कस्बों और गांवों का भरण-पोषण करते हैं।
      </>
    ),
  },
  {
    content: (
      <>
        अव्यवस्थित खनन (जिसका दायरा{" "}
        <strong className="font-semibold text-[#181E1A]">आधिकारिक पट्टा क्षेत्रों से 5–10 गुना अधिक</strong>{" "}
        है) से अस्तित्व के संकट में हैं, जिससे सिलिकोसिस, टीबी, अस्थमा, घरों व स्कूलों में दरारें, जल संकट, धूल और टूटी सड़कें हो रही हैं।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">
          अनियंत्रित रियल एस्टेट और शहरीकरण
        </strong>{" "}
        — जैसे एनसीआर, जयपुर व उदयपुर के आसपास अवैध फार्महाउस व रिसॉर्ट — तथा 40% क्राउन कवर जैसी बहिष्कारकारी डीम्ड वन सीमाओं से गंभीर खतरे में हैं।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">पांचवीं अनुसूची (Schedule 5) क्षेत्रों</strong>{" "}
        में ग्राम सभा सहमति के उल्लंघन सहित नागरिकों की कीमत पर{" "}
        <strong className="font-semibold text-[#181E1A]">अलोकतांत्रिक शासन</strong> से प्रभावित हैं।
      </>
    ),
  },
  {
    content: (
      <>
        दिल्ली, हरियाणा, राजस्थान और गुजरात में फैले{" "}
        <strong className="font-semibold text-[#181E1A]">64 से अधिक जिलों</strong> (यूपी व एमपी के हिस्सों सहित) में विस्तृत हैं।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">
          30 मीटर (100 फीट) से कम सापेक्ष ऊंचाई की लाखों छोटी पहाड़ियों
        </strong>{" "}
        को समाहित करती हैं जो पारिस्थितिक रूप से उतनी ही महत्वपूर्ण हैं और उनकी पहचान व संरक्षण आवश्यक है।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">
          30 से 100 मीटर सापेक्ष ऊंचाई और उससे अधिक की हजारों पहाड़ियों
        </strong>{" "}
        को भी समाहित करती हैं।
      </>
    ),
  },
];

export const CHARTER_ITEMS_EN: CharterItemData[] = [
  {
    id: 1,
    title: "No height-based criteria.",
    paragraphs: [
      <>
        Reject any minimum height cutoff for delineating the Aravallis. Height-based filters exclude{" "}
        <strong className="font-semibold text-[#181E1A]">
          lakhs of low hills below 30m (100 ft) and thousands between 30m and 100m
        </strong>{" "}
        that perform vital ecological and aquifer-recharge functions.
      </>,
      <>
        Identify and protect all hills and entire hills—including both{" "}
        <strong className="font-semibold text-[#181E1A]">lower and upper slopes</strong>—along with all revenue classifications such as{" "}
        <strong className="font-semibold text-[#181E1A]">
          magariyan, gair mumkin pahar, bhood, rada, and rundh
        </strong>
        .
      </>,
    ],
  },
  {
    id: 2,
    title: "Identify deemed forests with realistic criteria.",
    paragraphs: [
      <>
        Complete deemed forest identification across all Aravalli states (especially Haryana and Rajasthan) in compliance with Supreme Court orders (
        <strong className="font-semibold text-[#181E1A]">T.N. Godavarman 1996</strong> and{" "}
        <strong className="font-semibold text-[#181E1A]">Lafarge Umiam 2011</strong>).
      </>,
      <>
        Reject exclusionary <strong className="font-semibold text-[#181E1A]">40% crown-cover cutoffs</strong>—around three-quarters of Haryana&apos;s forest cover falls below 40% canopy, natural to dry deciduous and tropical thorn ecosystems. Include all{" "}
        <strong className="font-semibold text-[#181E1A]">gair mumkin pahar</strong>,{" "}
        <strong className="font-semibold text-[#181E1A]">scrub forests (0–10%)</strong>,{" "}
        <strong className="font-semibold text-[#181E1A]">open forests (10–40%)</strong>, Rajasthan&apos;s{" "}
        <strong className="font-semibold text-[#181E1A]">Kapoor Committee</strong> recommendations, and forest blanks in uncultivated Aravalli areas.
      </>,
    ],
  },
  {
    id: 3,
    title: "Respect & incorporate existing regional approaches.",
    paragraphs: [
      <>
        Retain court-adjudicated local and state frameworks that have evolved to identify the Aravallis: Delhi&apos;s SC-mandated{" "}
        <strong className="font-semibold text-[#181E1A]">morphological ridge</strong>, Haryana&apos;s{" "}
        <strong className="font-semibold text-[#181E1A]">1992 Aravalli Notification</strong> and NCR revenue terms (including{" "}
        <strong className="font-semibold text-[#181E1A]">gair mumkin pahar</strong>), and Rajasthan&apos;s Forest Survey of India (FSI){" "}
        <strong className="font-semibold text-[#181E1A]">3-degree minimum slope approach</strong>.
      </>,
      <>
        Any common range-wide delineation framework must{" "}
        <strong className="font-semibold text-[#181E1A]">supplement, never substitute</strong>, existing local and judicial protections.
      </>,
    ],
  },
  {
    id: 4,
    title: "No real estate in the Aravallis.",
    introParagraphs: [
      <>
        The Aravallis are too precious to sacrifice to unchecked real estate and urbanization—evident in hundreds of illegal farmhouses and resorts in Faridabad and Gurugram and sprawling resort/real-estate projects around Jaipur, Udaipur, and other towns.
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">Prohibit all construction:</strong> Ban all commercial, industrial, residential, and tourism real estate and construction across the Aravallis, and remove illegal farmhouses and resorts.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Zone Aravallis as no-construction:</strong> Amend city masterplans and countryside/regional plans to reflect strict no-construction zoning in Aravalli areas, especially peri-urban zones around towns and cities.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Retain &amp; extend the 0.5% NCZ cap:</strong> Retain the{" "}
        <strong className="font-semibold text-[#181E1A]">0.5% Natural Conservation Zone (NCZ)</strong> construction cap from NCR Regional Plan 2021 in{" "}
        <strong className="font-semibold text-[#181E1A]">NCR Regional Plan 2041</strong>, and extend that 0.5% NCZ cap across the entire Aravalli range with a complete freeze on commercial real estate.
      </>,
    ],
  },
  {
    id: 5,
    title: "Assess environmental & human impacts of haphazard mining.",
    introParagraphs: [
      <>
        Haphazard mining has devastated the Aravallis, with an actual footprint{" "}
        <strong className="font-semibold text-[#181E1A]">5–10 times beyond official lease areas</strong> due to illegal mining, mulba/waste dumping, and unrestored abandoned pits—causing silicosis, TB, asthma, cracked homes and schools, water depletion, dust pollution, broken roads, and dumper accidents.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          Before any mining renewals or new licences are considered, mandate:
        </strong>
      </>,
    ],
    subBullets: [
      <>
        A publicly accessible{" "}
        <strong className="font-semibold text-[#181E1A]">sub-meter high-resolution satellite baseline</strong> of the entire Aravallis showing mined and mining-impacted areas.
      </>,
      <>
        A <strong className="font-semibold text-[#181E1A]">3D LiDAR survey</strong> to map all mining-impacted terrain in three dimensions.
      </>,
      <>
        Exact quantification of <strong className="font-semibold text-[#181E1A]">legal and illegal mined area, depth, and volume (in cu. m.)</strong>.
      </>,
      <>
        A cumulative impact assessment covering human health, habitations, aquifers, rivers/streams, forest cover, wildlife, and grazing lands.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Ex-ante and ex-post</strong> health, livelihood, and environmental loss assessments.
      </>,
      <>
        Enforceable safeguard protocols to prevent human and ecological harm.
      </>,
      <>
        A comprehensive review of all pending{" "}
        <strong className="font-semibold text-[#181E1A]">District Court, High Court, NGT, and Supreme Court</strong> cases to address community grievances.
      </>,
    ],
  },
  {
    id: 6,
    title: "Earmark almost entire Aravallis as No-Go Areas for mining.",
    introParagraphs: [
      <>
        Establish a strict ecological and social screening protocol that designates{" "}
        <strong className="font-semibold text-[#181E1A]">almost the entire Aravalli area in every tehsil as a No-Go Zone for mining</strong>, prohibiting leases wherever any critical ecological, hydrological, cultural, or habitation factor is present:
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">Wildlife &amp; biodiversity:</strong> Critical habitats, tiger and leopard corridors, migratory bird flyways, rare/threatened/endangered bird breeding and seasonal habitats, butterfly/insect/reptile hotspots, native grasslands, and{" "}
        <strong className="font-semibold text-[#181E1A]">15–20 Aravalli forest types/sub-types</strong>.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Sacred &amp; cultural landscapes:</strong> All sacred groves (orans/banis), pilgrimage sites, and sites of cultural significance.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Aquifers, rivers &amp; drinking water catchments:</strong> Critical groundwater recharge aquifers and all drinking water catchments, including the Banas, Khari, and Dai rivers feeding{" "}
        <strong className="font-semibold text-[#181E1A]">Bisalpur Dam</strong> and the Girijan river feeding{" "}
        <strong className="font-semibold text-[#181E1A]">Boochara Dam</strong>.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Foothill lakes &amp; tiger reserve buffers:</strong> Lake submergence, buffer, and catchment zones including Jaipur&apos;s{" "}
        <strong className="font-semibold text-[#181E1A]">Galta Talab</strong>, the{" "}
        <strong className="font-semibold text-[#181E1A]">Sambhar Lake Ramsar site</strong> (Menda and Rupangarh river inflows), and the{" "}
        <strong className="font-semibold text-[#181E1A]">Sariska Tiger Reserve buffer zone</strong>.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Habitation safety buffer &amp; local governance:</strong> Raise minimum mining distance from homes and schools from ~300m to{" "}
        <strong className="font-semibold text-[#181E1A]">500–1000m</strong>; empower Panchayats to declare their areas No-Go zones; and require{" "}
        <strong className="font-semibold text-[#181E1A]">annual third-party audits</strong>.
      </>,
    ],
  },
  {
    id: 7,
    title: "Cumulative Environmental Impact Assessment.",
    paragraphs: [
      <>
        Move beyond fragmented lease-by-lease clearances by mandating{" "}
        <strong className="font-semibold text-[#181E1A]">
          district- or region-wide cumulative Environmental Impact Assessments (EIAs)
        </strong>{" "}
        prior to approving any new mining lease.
      </>,
      <>
        Every cumulative EIA must evaluate the combined, long-term load of{" "}
        <strong className="font-semibold text-[#181E1A]">both existing and proposed mines</strong> on regional air quality, groundwater tables, watershed continuity, wildlife corridors, and community health.
      </>,
    ],
  },
  {
    id: 8,
    title: "Wildlife, cattle & livestock passages.",
    paragraphs: [
      <>
        Systematically assess linear infrastructure barriers—including{" "}
        <strong className="font-semibold text-[#181E1A]">
          roads, rail lines, pipelines, and high-tension power lines
        </strong>
        —that fragment Aravalli wildlife corridors and seasonal movement routes.
      </>,
      <>
        Mandate engineered mitigation passages such as{" "}
        <strong className="font-semibold text-[#181E1A]">
          wildlife underpasses and vehicle flyovers
        </strong>{" "}
        along key corridors while preserving{" "}
        <strong className="font-semibold text-[#181E1A]">
          free cattle and livestock movement
        </strong>{" "}
        for foothill pastoral and farming communities.
      </>,
    ],
  },
  {
    id: 9,
    title: "PESA enforcement & Community Forest Rights.",
    paragraphs: [
      <>
        Recognise <strong className="font-semibold text-[#181E1A]">Gram Sabhas and Adivasi communities</strong> as equal partners in conserving, restoring, and managing Aravalli forests, water sources, grazing commons, and sacred groves.
      </>,
      <>
        Prohibit mining or quarrying in{" "}
        <strong className="font-semibold text-[#181E1A]">Schedule 5 areas</strong> without the prior informed consent of the concerned Gram Sabha under the{" "}
        <strong className="font-semibold text-[#181E1A]">PESA Act, 1996</strong> and the{" "}
        <strong className="font-semibold text-[#181E1A]">Forest Rights Act, 2006</strong>, as reiterated by the Supreme Court&apos;s{" "}
        <strong className="font-semibold text-[#181E1A]">18.11.2026 Bibol Toppo</strong> judgement.
      </>,
      <>
        Allow Schedule 5 Panchayats to declare their areas No-Go zones, implement{" "}
        <strong className="font-semibold text-[#181E1A]">Community Forest Rights (CFRs)</strong> in a time-bound manner, and ensure conservation measures never evict communities or restrict customary livelihoods.
      </>,
    ],
  },
  {
    id: 10,
    title: "Agriculture, farmers' livelihoods & water security.",
    introParagraphs: [
      <>
        Protect fertile foothill farmlands, traditional irrigation systems, and natural monsoon drainage from mining, waste dumping, and real estate—without restricting lawful farming or animal husbandry.
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">Independent monitoring &amp; polluter-pays:</strong> Enforce independent monitoring of dust, soil, water, and crop damage with strict polluter-pays compensation to affected farmers.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Rainfed crops &amp; native pastures:</strong> Support rainfed traditional crops (millets, pulses, oilseeds) and restore native pasturelands.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Assured prices for sustainable wild &amp; medicinal produce:</strong> Establish assured minimum prices and public procurement for sustainable medicinal and wild produce—including{" "}
        <strong className="font-semibold text-[#181E1A]">
          guggal, ashwagandha, aloe vera, isabgol, senna, shatavari, bael, and amla
        </strong>
        —under a dedicated funded programme with{" "}
        <strong className="font-semibold text-[#181E1A]">annual village-level public reporting</strong>.
      </>,
    ],
  },
  {
    id: 11,
    title: "Audit & targeted use of District Mining Fund Trust (DMFT).",
    introParagraphs: [
      <>
        Enforce central <strong className="font-semibold text-[#181E1A]">PMKKKY (2024)</strong> guidelines and{" "}
        <strong className="font-semibold text-[#181E1A]">Rajasthan DMFT (2025)</strong> rules requiring at least{" "}
        <strong className="font-semibold text-[#181E1A]">70% of DMFT funds</strong> to go directly to directly mining-impacted areas rather than being dispersed district-wide.
      </>,
    ],
    subBullets: [
      <>
        Earmark DMFT funds specifically for directly mining-impacted hamlets, villages, and panchayats.
      </>,
      <>
        Fund dedicated health screening, treatment, and care for mine workers and affected communities.
      </>,
      <>
        Mandate <strong className="font-semibold text-[#181E1A]">Gram Sabha planning and approval</strong> of DMFT projects (especially in Schedule 5 areas).
      </>,
      <>
        Conduct <strong className="font-semibold text-[#181E1A]">annual financial and social audits</strong> tracking actual expenditure in impacted villages versus broader areas.
      </>,
    ],
  },
  {
    id: 12,
    title: "Labour safeguards & social audit.",
    introParagraphs: [
      <>
        End the system of privatised profits and socialised health costs—where operators capture mineral rents while workers and communities suffer{" "}
        <strong className="font-semibold text-[#181E1A]">silicosis, TB, and asthma</strong> alongside shrinking mechanised employment.
      </>,
    ],
    subBullets: [
      <>
        Guarantee <strong className="font-semibold text-[#181E1A]">living wages above minimum wage</strong>, secure contracts, and full social security for both casual and permanent workers.
      </>,
      <>
        Enforce protective safety gear, dust suppression, and safe mining practices.
      </>,
      <>
        Provide regular health screening, medical facilities, insurance cover, and timely compensation for occupational diseases.
      </>,
      <>
        Mandate <strong className="font-semibold text-[#181E1A]">annual third-party social audits</strong> of mines and full{" "}
        <strong className="font-semibold text-[#181E1A]">legal mine-to-buyer material traceability</strong>.
      </>,
    ],
  },
];

export const CHARTER_ITEMS_HI: CharterItemData[] = [
  {
    id: 1,
    title: "ऊंचाई आधारित कोई मानदंड नहीं।",
    paragraphs: [
      <>
        अरावली के सीमांकन के लिए किसी भी न्यूनतम ऊंचाई सीमा को खारिज किया जाए। ऊंचाई आधारित मानदंड{" "}
        <strong className="font-semibold text-[#181E1A]">
          30 मीटर (100 फीट) से कम की लाखों छोटी पहाड़ियों और 30 से 100 मीटर के बीच की हजारों पहाड़ियों
        </strong>{" "}
        को बाहर कर देते हैं, जो पारिस्थितिकी और भूजल पुनर्भरण के लिए अत्यंत महत्वपूर्ण हैं।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">निचली और ऊपरी दोनों ढलानों</strong> सहित सभी पहाड़ियों और पूरी पहाड़ियों को अरावली मानकर संरक्षित किया जाए, साथ ही सभी राजस्व श्रेणियों जैसे{" "}
        <strong className="font-semibold text-[#181E1A]">
          मगरियां, गैर मुमकिन पहाड़, भूड़, राड़ा और रूंध
        </strong>{" "}
        को भी शामिल किया जाए।
      </>,
    ],
  },
  {
    id: 2,
    title: "यथार्थवादी मानदंडों के साथ डीम्ड वनों (Deemed Forests) की पहचान।",
    paragraphs: [
      <>
        सुप्रीम कोर्ट के आदेशों (
        <strong className="font-semibold text-[#181E1A]">टी.एन. गोदावर्मन 1996</strong> और{" "}
        <strong className="font-semibold text-[#181E1A]">लाफार्ज उमियाम 2011</strong>) के अनुसार सभी अरावली राज्यों (विशेषकर हरियाणा और राजस्थान) में डीम्ड वनों की पहचान का कार्य पूरा किया जाए।
      </>,
      <>
        बहिष्कार करने वाली <strong className="font-semibold text-[#181E1A]">40% क्राउन-कवर सीमा</strong> को खारिज करें—हरियाणा के लगभग तीन-चौथाई वनों का आवरण 40% से कम है, जो शुष्क पर्णपाती और कांटेदार वनों की स्वाभाविक प्रकृति है। सभी{" "}
        <strong className="font-semibold text-[#181E1A]">गैर मुमकिन पहाड़</strong>,{" "}
        <strong className="font-semibold text-[#181E1A]">झाड़ी वन (0–10%)</strong>,{" "}
        <strong className="font-semibold text-[#181E1A]">खुले वन (10–40%)</strong>, राजस्थान की{" "}
        <strong className="font-semibold text-[#181E1A]">कपूर समिति</strong> की सिफारिशों और अकृषित अरावली क्षेत्रों के खाली भू-भागों (blanks) को शामिल किया जाए।
      </>,
    ],
  },
  {
    id: 3,
    title: "विद्यमान क्षेत्रीय प्रक्रियाओं का सम्मान व समावेश।",
    paragraphs: [
      <>
        अदालती निगरानी में विकसित स्थानीय और राज्य-स्तरीय पहचान प्रक्रियाओं को यथावत जारी रखा जाए: दिल्ली का सुप्रीम कोर्ट द्वारा अनिवार्य{" "}
        <strong className="font-semibold text-[#181E1A]">मॉर्फोलॉजिकल रिज (morphological ridge)</strong>, हरियाणा की{" "}
        <strong className="font-semibold text-[#181E1A]">1992 अरावली अधिसूचना</strong> व एनसीआर राजस्व शब्द (गैर मुमकिन पहाड़ सहित), और राजस्थान में भारतीय वन सर्वेक्षण (FSI) का{" "}
        <strong className="font-semibold text-[#181E1A]">3-डिग्री न्यूनतम ढलान दृष्टिकोण</strong>।
      </>,
      <>
        कोई भी साझा ढांचा विद्यमान स्थानीय और न्यायिक सुरक्षाओं का{" "}
        <strong className="font-semibold text-[#181E1A]">पूरक होना चाहिए, उनका विकल्प कभी नहीं</strong>।
      </>,
    ],
  },
  {
    id: 4,
    title: "अरावली में रियल एस्टेट पर पूर्ण रोक।",
    introParagraphs: [
      <>
        अरावली को अनियंत्रित रियल एस्टेट और शहरीकरण की भेंट नहीं चढ़ाया जा सकता—फरीदाबाद व गुरुग्राम में सैकड़ों अवैध फार्महाउस व रिसॉर्ट और जयपुर व उदयपुर के आसपास फैली रियल एस्टेट परियोजनाएं इसका प्रमाण हैं।
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">सभी निर्माण प्रतिबंधित करें:</strong> अरावली में व्यावसायिक, औद्योगिक, आवासीय और पर्यटन संबंधी सभी रियल एस्टेट व निर्माण पर रोक लगे, और अवैध फार्महाउस व रिसॉर्ट हटाए जाएं।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">मास्टर प्लान व क्षेत्रीय योजनाओं में नो-कंस्ट्रक्शन जोन:</strong> शहरों के मास्टर प्लान और ग्रामीण/क्षेत्रीय योजनाओं में अरावली क्षेत्रों को नो-कंस्ट्रक्शन जोन के रूप में दर्ज किया जाए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">0.5% NCZ सीमा बनाए रखें और पूरे क्षेत्र में लागू करें:</strong> एनसीआर क्षेत्रीय योजना 2021 की{" "}
        <strong className="font-semibold text-[#181E1A]">0.5% प्राकृतिक संरक्षण क्षेत्र (NCZ)</strong> निर्माण सीमा को{" "}
        <strong className="font-semibold text-[#181E1A]">एनसीआर क्षेत्रीय योजना 2041</strong> में यथावत रखें, और व्यावसायिक रियल एस्टेट पर पूर्ण रोक के साथ इस 0.5% NCZ सीमा को पूरी अरावली श्रृंखला में लागू करें।
      </>,
    ],
  },
  {
    id: 5,
    title: "अव्यवस्थित खनन के पर्यावरणीय व मानवीय प्रभावों का आकलन।",
    introParagraphs: [
      <>
        अव्यवस्थित खनन ने अरावली को तबाह किया है—अवैध खनन, मलबा डंपिंग और परित्यक्त खदानों के कारण इसका वास्तविक दायरा{" "}
        <strong className="font-semibold text-[#181E1A]">आधिकारिक पट्टा क्षेत्रों से 5–10 गुना अधिक</strong> है, जिससे सिलिकोसिस, टीबी, अस्थमा, घरों व स्कूलों में दरारें, जल संकट, धूल प्रदूषण, टूटी सड़कें और डंपर दुर्घटनाएं बढ़ी हैं।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          किसी भी खनन नवीनीकरण या नए लाइसेंस से पहले अनिवार्य रूप से कराया जाए:
        </strong>
      </>,
    ],
    subBullets: [
      <>
        खनन व खनन-प्रभावित क्षेत्रों को दर्शाने वाला सार्वजनिक{" "}
        <strong className="font-semibold text-[#181E1A]">सब-मीटर उच्च-रिज़ॉल्यूशन उपग्रह बेसलाइन</strong>।
      </>,
      <>
        सभी खनन-प्रभावित क्षेत्रों के त्रि-आयामी (3D) मानचित्रण हेतु <strong className="font-semibold text-[#181E1A]">3D LiDAR सर्वेक्षण</strong>।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">वैध और अवैध खनन क्षेत्र, गहराई और मात्रा (घन मीटर में)</strong> का सटीक आकलन।
      </>,
      <>
        मानव स्वास्थ्य, बस्तियों, जलभृतों, नदियों/धाराओं, वनावरण, वन्यजीवों और चरागाहों पर संचयी प्रभाव आकलन।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">पूर्व-प्रभाव (ex-ante) और पश्च-प्रभाव (ex-post)</strong> स्वास्थ्य, आजीविका और पर्यावरणीय क्षति आकलन।
      </>,
      <>
        मानवीय व पारिस्थितिक क्षति रोकने हेतु लागू करने योग्य सुरक्षा प्रोटोकॉल।
      </>,
      <>
        समुदायों की शिकायतों के समाधान हेतु{" "}
        <strong className="font-semibold text-[#181E1A]">जिला अदालतों, उच्च न्यायालयों, एनजीटी और सुप्रीम कोर्ट</strong> में लंबित सभी मामलों की समीक्षा।
      </>,
    ],
  },
  {
    id: 6,
    title: "लगभग संपूर्ण अरावली को खनन के लिए नो-गो (No-Go) क्षेत्र घोषित करना।",
    introParagraphs: [
      <>
        एक सख्त पारिस्थितिक व सामाजिक जांच प्रोटोकॉल बनाया जाए जिसके तहत{" "}
        <strong className="font-semibold text-[#181E1A]">प्रत्येक तहसील में लगभग संपूर्ण अरावली क्षेत्र को खनन के लिए नो-गो जोन घोषित</strong> किया जाए, और निम्नलिखित में से किसी भी कारक की उपस्थिति में खनन पट्टा प्रतिबंधित हो:
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">वन्यजीव व जैव विविधता:</strong> महत्वपूर्ण आवास, बाघ व तेंदुआ गलियारे, प्रवासी पक्षियों के मार्ग (flyways), दुर्लभ/संकटग्रस्त पक्षियों के प्रजनन व मौसमी आवास, तितली/कीट/सरीसृप आवास, प्राकृतिक घास के मैदान और{" "}
        <strong className="font-semibold text-[#181E1A]">15–20 अरावली वन प्रकार/उप-प्रकार</strong>।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">पवित्र व सांस्कृतिक स्थल:</strong> सभी पवित्र उपवन (ओरण/बनी), तीर्थ स्थल और सांस्कृतिक महत्व के क्षेत्र।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">जलभृत, नदियाँ व पेयजल जलग्रहण:</strong> महत्वपूर्ण भूजल पुनर्भरण जलभृत तथा सभी पेयजल जलग्रहण क्षेत्र—जैसे{" "}
        <strong className="font-semibold text-[#181E1A]">बीसलपुर बांध</strong> को भरने वाली बनास, खारी व डाई नदियाँ और{" "}
        <strong className="font-semibold text-[#181E1A]">बूचारा बांध</strong> को भरने वाली गिरिजन नदी।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">तलहटी झीलें व टाइगर रिजर्व बफर:</strong> झीलों का डूब, बफर व जलग्रहण क्षेत्र—जैसे जयपुर का{" "}
        <strong className="font-semibold text-[#181E1A]">गलता तालाब</strong>,{" "}
        <strong className="font-semibold text-[#181E1A]">सांभर झील रामसर स्थल</strong> (मेंढा व रूपनगढ़ नदियाँ) और{" "}
        <strong className="font-semibold text-[#181E1A]">सरिस्का टाइगर रिजर्व बफर जोन</strong>।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">बस्तियों से सुरक्षा दूरी व स्थानीय अधिकार:</strong> घरों व स्कूलों से खनन की न्यूनतम दूरी ~300 मीटर से बढ़ाकर{" "}
        <strong className="font-semibold text-[#181E1A]">500–1000 मीटर</strong> की जाए; पंचायतों को नो-गो क्षेत्र घोषित करने का अधिकार मिले; और{" "}
        <strong className="font-semibold text-[#181E1A]">वार्षिक तृतीय-पक्ष ऑडिट</strong> अनिवार्य हो।
      </>,
    ],
  },
  {
    id: 7,
    title: "संचयी पर्यावरणीय प्रभाव आकलन (Cumulative EIA)।",
    paragraphs: [
      <>
        टुकड़ों में पट्टेवार स्वीकृतियों से आगे बढ़कर, किसी भी नए खनन पट्टे की मंजूरी से पहले{" "}
        <strong className="font-semibold text-[#181E1A]">
          जिला या क्षेत्र-व्यापी संचयी पर्यावरणीय प्रभाव आकलन (Cumulative EIA)
        </strong>{" "}
        अनिवार्य किया जाए।
      </>,
      <>
        प्रत्येक संचयी आकलन में{" "}
        <strong className="font-semibold text-[#181E1A]">मौजूदा और प्रस्तावित दोनों खदानों</strong> के क्षेत्रीय वायु गुणवत्ता, भूजल स्तर, जलग्रहण निरंतरता, वन्यजीव गलियारों और सामुदायिक स्वास्थ्य पर पड़ने वाले संयुक्त प्रभाव का मूल्यांकन होना चाहिए।
      </>,
    ],
  },
  {
    id: 8,
    title: "वन्यजीव, मवेशी और पशुधन आवागमन मार्ग (Passages)।",
    paragraphs: [
      <>
        अरावली के वन्यजीव गलियारों और मौसमी आवागमन मार्गों को बाधित करने वाली रेखीय संरचनाओं—जैसे{" "}
        <strong className="font-semibold text-[#181E1A]">
          सड़कें, रेल लाइनें, पाइपलाइन और हाई-टेंशन बिजली लाइनें
        </strong>
        —का व्यवस्थित आकलन किया जाए।
      </>,
      <>
        प्रमुख गलियारों पर{" "}
        <strong className="font-semibold text-[#181E1A]">
          वन्यजीव अंडरपास और वाहन फ्लाईओवर
        </strong>{" "}
        जैसे शमन मार्ग बनाए जाएं, साथ ही तलहटी के पशुपालक और कृषक समुदायों के लिए{" "}
        <strong className="font-semibold text-[#181E1A]">
          मवेशियों व पशुधन की मुक्त आवाजाही
        </strong>{" "}
        सुरक्षित रखी जाए।
      </>,
    ],
  },
  {
    id: 9,
    title: "पेसा (PESA) का क्रियान्वयन और सामुदायिक वन अधिकार (CFR)।",
    paragraphs: [
      <>
        अरावली के वनों, जल स्रोतों, चरागाहों और पवित्र उपवनों के संरक्षण, पुनर्स्थापन और प्रबंधन में{" "}
        <strong className="font-semibold text-[#181E1A]">ग्राम सभाओं और आदिवासी समुदायों</strong> को भागीदार के रूप में मान्यता दी जाए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">पेसा (PESA) अधिनियम, 1996</strong> और{" "}
        <strong className="font-semibold text-[#181E1A]">वन अधिकार अधिनियम, 2006</strong> के तहत—जिसे सुप्रीम कोर्ट ने{" "}
        <strong className="font-semibold text-[#181E1A]">18.11.2026 के बिबोल टोप्पो</strong> निर्णय में भी दोहराया है—संबंधित ग्राम सभा की पूर्व सूचित सहमति के बिना{" "}
        <strong className="font-semibold text-[#181E1A]">पांचवीं अनुसूची (Schedule 5) क्षेत्रों</strong> में किसी भी खनन या उत्खनन पर रोक लगे।
      </>,
      <>
        पांचवीं अनुसूची पंचायतों को अपने क्षेत्र को नो-गो जोन घोषित करने का अधिकार मिले,{" "}
        <strong className="font-semibold text-[#181E1A]">सामुदायिक वन अधिकार (CFRs)</strong> समयबद्ध तरीके से लागू हों, और संरक्षण उपायों का उपयोग समुदायों को बेदखल करने या पारंपरिक आजीविका रोकने के लिए कभी न हो।
      </>,
    ],
  },
  {
    id: 10,
    title: "कृषि, किसानों की आजीविका और जल सुरक्षा।",
    introParagraphs: [
      <>
        वैध खेती या पशुपालन पर रोक लगाए बिना, तलहटी की उपजाऊ कृषि भूमि, पारंपरिक सिंचाई और प्राकृतिक जल निकासी को खनन, मलबा डंपिंग और रियल एस्टेट से बचाया जाए।
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">स्वतंत्र निगरानी और &lsquo;प्रदूषक भुगतान&rsquo; सिद्धांत:</strong> धूल, मिट्टी, पानी और फसल नुकसान की स्वतंत्र निगरानी कर प्रभावित किसानों को प्रदूषक-भुगतान (polluter-pays) मुआवजा सुनिश्चित हो।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">वर्षा आधारित फसलें व देशी चरागाह:</strong> पारंपरिक वर्षा आधारित फसलों (मोटे अनाज/श्री अन्न, दलहन, तिलहन) और देशी चरागाहों को प्रोत्साहन दिया जाए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">औषधीय व वन उपज का सुनिश्चित न्यूनतम मूल्य:</strong> सतत औषधीय और जंगली उपज—जैसे{" "}
        <strong className="font-semibold text-[#181E1A]">
          गूगल, अश्वगंधा, एलोवेरा, ईसबगोल, सनाय (सेंना), शतावरी, बेल और आंवला
        </strong>
        —के लिए समर्पित वित्तपोषित कार्यक्रम और{" "}
        <strong className="font-semibold text-[#181E1A]">वार्षिक ग्राम-स्तरीय सार्वजनिक रिपोर्टिंग</strong> के साथ सुनिश्चित न्यूनतम मूल्य व सरकारी खरीद व्यवस्था हो।
      </>,
    ],
  },
  {
    id: 11,
    title: "डिस्ट्रिक्ट मिनरल फंड ट्रस्ट (DMFT) का ऑडिट और लक्षित उपयोग।",
    introParagraphs: [
      <>
        केंद्र के <strong className="font-semibold text-[#181E1A]">PMKKKY (2024)</strong> दिशानिर्देशों और{" "}
        <strong className="font-semibold text-[#181E1A]">राजस्थान DMFT (2025)</strong> नियमों को सख्ती से लागू किया जाए, जिनमें{" "}
        <strong className="font-semibold text-[#181E1A]">कम से कम 70% DMFT निधि</strong> सीधे खनन-प्रभावित क्षेत्रों पर खर्च करना अनिवार्य है।
      </>,
    ],
    subBullets: [
      <>
        DMFT निधि को पूरे जिले में फैलाने के बजाय सीधे खनन-प्रभावित ढाणियों, गांवों और पंचायतों के लिए आरक्षित किया जाए।
      </>,
      <>
        श्रमिकों और प्रभावित समुदायों की स्वास्थ्य जांच और उपचार का विशेष प्रावधान हो।
      </>,
      <>
        DMFT परियोजनाओं की योजना और स्वीकृति में <strong className="font-semibold text-[#181E1A]">ग्राम सभा की भागीदारी व अनुमोदन</strong> (विशेषकर पांचवीं अनुसूची क्षेत्रों में) अनिवार्य हो।
      </>,
      <>
        प्रभावित गांवों में वास्तविक व्यय के मूल्यांकन हेतु <strong className="font-semibold text-[#181E1A]">वार्षिक वित्तीय और सामाजिक ऑडिट</strong> कराया जाए।
      </>,
    ],
  },
  {
    id: 12,
    title: "श्रम सुरक्षा मानक और सामाजिक ऑडिट (Social Audit)।",
    introParagraphs: [
      <>
        निजीकृत मुनाफे और सामाजिकृत स्वास्थ्य लागतों की व्यवस्था समाप्त हो—जहां खदान संचालक मुनाफा कमाते हैं और श्रमिक व स्थानीय समुदाय{" "}
        <strong className="font-semibold text-[#181E1A]">सिलिकोसिस, टीबी और अस्थमा</strong> जैसी बीमारियों की कीमत चुकाते हैं।
      </>,
    ],
    subBullets: [
      <>
        अस्थायी व स्थायी दोनों श्रमिकों के लिए <strong className="font-semibold text-[#181E1A]">न्यूनतम से बेहतर जीवन-निर्वाह मजदूरी</strong>, सुरक्षित अनुबंध और सामाजिक सुरक्षा सुनिश्चित हो।
      </>,
      <>
        सुरक्षा उपकरण, धूल नियंत्रण और सुरक्षित खनन प्रक्रियाएं अनिवार्य की जाएं।
      </>,
      <>
        नियमित स्वास्थ्य जांच, चिकित्सा सुविधाएं, बीमा कवर और व्यावसायिक रोगों के लिए समयबद्ध मुआवजा प्रदान किया जाए।
      </>,
      <>
        अनुपालन हेतु खदानों का <strong className="font-semibold text-[#181E1A]">अनिवार्य वार्षिक तृतीय-पक्ष सामाजिक ऑडिट</strong> और{" "}
        <strong className="font-semibold text-[#181E1A]">वैध खदान-से-खरीदार सामग्री ट्रेसबिलिटी</strong> लागू की जाए।
      </>,
    ],
  },
];

export function getTranslations(lang: Language): TranslationDictionary {
  return TRANSLATIONS[lang] || TRANSLATIONS.en;
}

export function getCharterPreamble(lang: Language): PreamblePointItem[] {
  return lang === "hi" ? CHARTER_PREAMBLE_HI : CHARTER_PREAMBLE_EN;
}

export function getCharterItems(lang: Language): CharterItemData[] {
  return lang === "hi" ? CHARTER_ITEMS_HI : CHARTER_ITEMS_EN;
}
