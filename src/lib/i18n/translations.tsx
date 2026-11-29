import { ReactNode } from "react";
import { Language } from "./LanguageContext";

export interface PreamblePointItem {
  content: ReactNode;
}

export interface DemandItemData {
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
    demands: string;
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
    senderNoteTitle: string;
    senderNoteDesc: string;
    previewDraft: string;
    hideDraft: string;
    copyFullDraft: string;
    copiedToClipboard: string;
    draftCopiedToast: string;
    subjectLabel: string;
    consentNote: string;
    snapshotsHeading: string;
    snapshotsSubheading: string;
    showingCount: (visible: number, total: number) => string;
    showMore: (remaining: number) => string;
    noSnapshotsTitle: string;
    noSnapshotsDesc: string;
    noPublishedNote: string;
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
      demands: "Demands",
      appeals: "Appeals",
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
        "Spanning over 64 districts across Delhi, Haryana, Rajasthan, Gujarat, and outliers in UP & MP, the Aravallis are our lifeline—yet face devastation from mining, real estate, and undemocratic governance. Stand with citizens and civic organisations demanding non-negotiable protection.",
      appealCta: "Send Appeal to the HPC",
      clipCta: "Send 10s Geotagged Clip",
      voicesCta: "Watch Citizen Voices",
      facts: [
        {
          label: "No Height Cutoff",
          detail: "Protect all hills & deemed forests, including low hills below 30m and 100m",
        },
        {
          label: "No Real Estate",
          detail: "Prohibit construction and enforce the 0.5% NCZ limit range-wide",
        },
        {
          label: "No-Go Zones & PESA",
          detail: "Protect catchments, wildlife corridors, and Gram Sabha consent",
        },
      ],
    },
    charter: {
      heading: "Protect the Aravallis",
      subheading:
        "Non-negotiable requirements for conserving and protecting them for future generations.",
      taglineStrip:
        "अरावली है तो हम हैं · Aravalli hai to ham hai — We are because they are. We owe our existence to the Aravallis.",
      preambleLead: "Whereas the Aravallis:",
      showAllPoints: (total: number) => `Show all ${total} points`,
      showFewerPoints: "Show fewer points",
      petitionIntro:
        "We, a group of concerned citizens and civic organisations, residents of the Aravalli states of Delhi, Haryana, Rajasthan, Gujarat, and also UP/MP, state the following non-negotiable requirements for protecting the Aravallis:",
      closingSignoff:
        "On behalf of concerned citizens and civic organisations, and residents of the Aravalli states of Delhi, Haryana, Rajasthan, Gujarat, and also UP/MP, protecting the Aravallis.",
    },
    appeals: {
      heading: "Citizen's Appeal to the HPC",
      subheading:
        "Send your email to the High-Powered Committee and keep us in CC so your appeal joins the public record.",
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
        "To prevent Gmail from blocking long drafts, clicking above copies the full text automatically—just paste it into the email.",
      senderNoteTitle: "Sender account note:",
      senderNoteDesc:
        "Gmail uses whichever Google account is currently active in your browser as the sender (From). If you wish to send from another address, you can switch accounts directly within Gmail before sending.",
      previewDraft: "Preview Draft Letter",
      hideDraft: "Hide Draft Letter",
      copyFullDraft: "Copy Full Appeal Text",
      copiedToClipboard: "Copied to Clipboard",
      draftCopiedToast: "Full appeal text copied to clipboard",
      subjectLabel: "Subject:",
      consentNote:
        "By keeping appeals@savearavalli.org in CC, you consent to a redacted snapshot of your appeal (personal email & phone removed) being published below.",
      snapshotsHeading: "Published Appeal Snapshots",
      snapshotsSubheading: "Select any letter to inspect & zoom.",
      showingCount: (visible: number, total: number) =>
        `Showing ${visible} of ${total} redacted letters.`,
      showMore: (remaining: number) => `Show More (${remaining} Remaining)`,
      noSnapshotsTitle: "No Appeal Snapshots Published Yet",
      noSnapshotsDesc:
        "Send your appeal to the HPC with us in CC to have your snapshot published.",
      noPublishedNote: "Submitted citizen appeals will appear here once published.",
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
      noClipsDesc: "No citizen clips published yet. Be the first to share a 10-second geotagged clip.",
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
        "Protect the Aravallis is an independent citizen documentation archive created ahead of the Supreme Court High-Powered Committee report. We archive formal citizen appeals to the HPC and publish geotagged 10-second recordings from residents across Gujarat, Rajasthan, Haryana, and Delhi to register public support for protecting the Aravalli Biosphere Reserve.",
      quickLinksHeading: "Campaign Sections",
      contactsHeading: "HPC & Appeals Contact",
      hpcEmailLabel: "High-Powered Committee (HPC)",
      appealsDeskLabel: "Appeals CC Desk",
      sendAppealCta: "Send Appeal to the HPC",
      whatsappDeskLabel: "WhatsApp Campaign Desk",
      copyright: "© 2026 Protect the Aravallis Citizen Archive · Non-commercial initiative",
      subline: "For the Citizens.",
    },
    modals: {
      appealInspect: (name: string) => `Inspecting redacted HPC appeal letter by ${name}`,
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
      demands: "हमारी मांगें",
      appeals: "नागरिक अपील",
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
        "दिल्ली, हरियाणा, राजस्थान, गुजरात और यूपी व एमपी के हिस्सों सहित 64 से अधिक जिलों में फैली अरावली हमारी जीवनरेखा है—फिर भी यह खनन, रियल एस्टेट और अलोकतांत्रिक शासन से तबाही का सामना कर रही है। इसके गैर-समझौता संरक्षण की मांग कर रहे नागरिकों व नागरिक संगठनों के साथ खड़े हों।",
      appealCta: "HPC को नागरिक अपील भेजें",
      clipCta: "10 से. जियोटैग्ड वीडियो भेजें",
      voicesCta: "नागरिक आवाजें देखें",
      facts: [
        {
          label: "ऊंचाई की कोई सीमा नहीं",
          detail: "30 मीटर और 100 मीटर से कम की सभी पहाड़ियों व डीम्ड वनों का संरक्षण",
        },
        {
          label: "रियल एस्टेट निर्माण पर रोक",
          detail: "निर्माण प्रतिबंधित करें और पूरी श्रृंखला में 0.5% NCZ सीमा लागू करें",
        },
        {
          label: "नो-गो क्षेत्र व पेसा (PESA)",
          detail: "जलग्रहण क्षेत्रों, वन्यजीव गलियारों और ग्राम सभा सहमति की रक्षा करें",
        },
      ],
    },
    charter: {
      heading: "अरावली का संरक्षण",
      subheading:
        "भविष्य की पीढ़ियों के लिए इनके संरक्षण व सुरक्षा की गैर-समझौता आवश्यकताएं।",
      taglineStrip:
        "अरावली है तो हम हैं · Aravalli hai to ham hai — हम हैं क्योंकि वे हैं। हमारा अस्तित्व अरावली की देन है।",
      preambleLead: "चूँकि अरावली:",
      showAllPoints: (total: number) => `सभी ${total} बिंदु देखें`,
      showFewerPoints: "कम बिंदु दिखाएं",
      petitionIntro:
        "हम, दिल्ली, हरियाणा, राजस्थान, गुजरात तथा यूपी/एमपी के अरावली राज्यों के चिंतित नागरिकों और नागरिक संगठनों का समूह, अरावली की रक्षा के लिए निम्नलिखित गैर-समझौता आवश्यकताएं प्रस्तुत करते हैं:",
      closingSignoff:
        "अरावली की रक्षा में दिल्ली, हरियाणा, राजस्थान, गुजरात और यूपी/एमपी के अरावली राज्यों के चिंतित नागरिकों, नागरिक संगठनों और निवासियों की ओर से।",
    },
    appeals: {
      heading: "उच्चाधिकार प्राप्त समिति (HPC) को नागरिक अपील",
      subheading:
        "उच्चाधिकार प्राप्त समिति को अपना ईमेल भेजें और हमें CC में रखें ताकि आपकी अपील सार्वजनिक रिकॉर्ड का हिस्सा बन सके।",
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
        "जीमेल को लंबे ड्राफ्ट ब्लॉक करने से रोकने के लिए, ऊपर क्लिक करने से पूरा टेक्स्ट स्वतः कॉपी हो जाता है—बस इसे ईमेल में पेस्ट करें।",
      senderNoteTitle: "भेजने वाले खाते की जानकारी:",
      senderNoteDesc:
        "जीमेल आपके ब्राउज़र में सक्रिय गूगल खाते को प्रेषक (From) के रूप में उपयोग करता है। यदि आप किसी अन्य पते से भेजना चाहते हैं, तो भेजने से पहले जीमेल में खाता बदल सकते हैं।",
      previewDraft: "ड्राफ्ट पत्र देखें",
      hideDraft: "ड्राफ्ट पत्र छिपाएं",
      copyFullDraft: "पूरा अपील टेक्स्ट कॉपी करें",
      copiedToClipboard: "क्लिपबोर्ड पर कॉपी हो गया",
      draftCopiedToast: "पूरा अपील टेक्स्ट क्लिपबोर्ड पर कॉपी हो गया",
      subjectLabel: "विषय:",
      consentNote:
        "appeals@savearavalli.org को CC में रखकर, आप अपनी अपील का संपादित स्नैपशॉट (व्यक्तिगत फोन व ईमेल हटाकर) नीचे प्रकाशित करने की सहमति देते हैं।",
      snapshotsHeading: "दर्ज की गई नागरिक अपीलें",
      snapshotsSubheading: "पत्र को बड़ा करके देखने के लिए क्लिक करें।",
      showingCount: (visible: number, total: number) =>
        `${total} में से ${visible} संपादित अपील पत्र दिखाए जा रहे हैं।`,
      showMore: (remaining: number) => `और अपीलें देखें (${remaining} शेष)`,
      noSnapshotsTitle: "अभी तक कोई अपील प्रकाशित नहीं हुई है",
      noSnapshotsDesc:
        "अपनी अपील HPC को हमें CC में रखकर भेजें ताकि आपका स्नैपशॉट प्रकाशित हो सके।",
      noPublishedNote: "प्रस्तुत नागरिक अपीलें प्रकाशित होने के बाद यहाँ दिखाई देंगी।",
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
        "प्रोटेक्ट द अरावलीज़ सुप्रीम कोर्ट की उच्चाधिकार प्राप्त समिति (HPC) की रिपोर्ट से पहले तैयार किया गया एक स्वतंत्र नागरिक दस्तावेजीकरण संग्रह है। हम HPC को भेजी गई औपचारिक नागरिक अपीलों को संग्रहित करते हैं और गुजरात, राजस्थान, हरियाणा तथा दिल्ली-एनसीआर के निवासियों की जियोटैग्ड 10-सेकंड की रिकॉर्डिंग्स प्रकाशित करते हैं।",
      quickLinksHeading: "अभियान अनुभाग",
      contactsHeading: "HPC व अपील संपर्क",
      hpcEmailLabel: "उच्चाधिकार प्राप्त समिति (HPC)",
      appealsDeskLabel: "अपील सीसी डेस्क",
      sendAppealCta: "HPC को नागरिक अपील भेजें",
      whatsappDeskLabel: "व्हाट्सएप अभियान डेस्क",
      copyright: "© 2026 प्रोटेक्ट द अरावलीज़ नागरिक अभिलेखागार · गैर-व्यावसायिक पहल",
      subline: "नागरिकों के लिए।",
    },
    modals: {
      appealInspect: (name: string) => `${name} द्वारा भेजी गई संपादित अपील का निरीक्षण`,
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
        have always been a part of who we are, our home, the land of our ancestors, and our eternal guardians.
      </>
    ),
  },
  {
    content: (
      <>
        are the lifeline for communities and are home to{" "}
        <strong className="font-semibold text-[#181E1A]">thousands of species</strong>{" "}
        of plants and animals, birds, insects, reptiles, etc. that have co-evolved over millions of years.
      </>
    ),
  },
  {
    content: (
      <>
        are a biosphere that is home to{" "}
        <strong className="font-semibold text-[#181E1A]">thousands of communities</strong>{" "}
        that reside in their foothills and depend on them for physical and spiritual sustenance.
      </>
    ),
  },
  {
    content: (
      <>
        have witnessed the evolution of a diversity of cultures and belief systems including music, food, attire, languages, herbal medicine, and local wisdom.
      </>
    ),
  },
  {
    content: (
      <>
        play a critical role in protecting{" "}
        <strong className="font-semibold text-[#181E1A]">
          east Rajasthan, Delhi NCR, and the Indo-Gangetic plain from desertification
        </strong>
        .
      </>
    ),
  },
  {
    content: (
      <>
        host certain unique forest types spread across{" "}
        <strong className="font-semibold text-[#181E1A]">notified and deemed forests</strong>{" "}
        that have evolved in their unique rocky environment.
      </>
    ),
  },
  {
    content: (
      <>
        provide a variety of{" "}
        <strong className="font-semibold text-[#181E1A]">ecosystem services</strong>{" "}
        – aquifer recharge, sustaining rivers, streams, waterbodies, sacred groves, desertification control, fuelwood, grazing and fodder, and agriculture.
      </>
    ),
  },
  {
    content: (
      <>
        include{" "}
        <strong className="font-semibold text-[#181E1A]">
          critical drinking water &amp; irrigation catchments
        </strong>{" "}
        that sustain our cities, towns, and villages.
      </>
    ),
  },
  {
    content: (
      <>
        are in an existential crisis and are being devastated by mining for short-sighted gains on the false promise of employment, bringing severe health hazards, untreatable diseases like{" "}
        <strong className="font-semibold text-[#181E1A]">silicosis</strong>, and environmental degradation.
      </>
    ),
  },
  {
    content: (
      <>
        are also threatened by the{" "}
        <strong className="font-semibold text-[#181E1A]">
          spread of real estate and urban infrastructure
        </strong>
        .
      </>
    ),
  },
  {
    content: (
      <>
        and{" "}
        <strong className="font-semibold text-[#181E1A]">undemocratic governance</strong>{" "}
        at the expense of the citizens, including in{" "}
        <strong className="font-semibold text-[#181E1A]">Schedule 5 areas</strong>.
      </>
    ),
  },
  {
    content: (
      <>
        cover{" "}
        <strong className="font-semibold text-[#181E1A]">over 64 districts</strong>{" "}
        spread over Delhi, Haryana, Rajasthan, and Gujarat with outliers in UP and MP.
      </>
    ),
  },
  {
    content: (
      <>
        include{" "}
        <strong className="font-semibold text-[#181E1A]">
          lakhs of low hills of less than 30 m (100 feet)
        </strong>{" "}
        relative height that are equally important ecologically and need to be identified and protected.
      </>
    ),
  },
  {
    content: (
      <>
        also include{" "}
        <strong className="font-semibold text-[#181E1A]">
          thousands of hills between 30 to 100 m
        </strong>{" "}
        relative heights and higher.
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
        समुदायों की जीवनरेखा हैं और पेड़-पौधों, पशुओं, पक्षियों, कीटों, सरीसृपों आदि की{" "}
        <strong className="font-semibold text-[#181E1A]">हजारों प्रजातियों</strong> का घर हैं जो लाखों वर्षों में साथ-साथ विकसित हुई हैं।
      </>
    ),
  },
  {
    content: (
      <>
        एक ऐसा जीवमंडल हैं जो तलहटी में बसे{" "}
        <strong className="font-semibold text-[#181E1A]">हजारों समुदायों</strong> का घर हैं जो शारीरिक और आध्यात्मिक पोषण के लिए इन पर निर्भर हैं।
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
          पूर्वी राजस्थान, दिल्ली एनसीआर और गंगा-सिंधु के मैदान को मरुस्थलीकरण से बचाने
        </strong>{" "}
        में अत्यंत महत्वपूर्ण भूमिका निभाती हैं।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">अधिसूचित और डीम्ड वनों (notified and deemed forests)</strong>{" "}
        में फैले ऐसे विशेष वन प्रकारों को आश्रय देती हैं जो इसके विशिष्ट पथरीले वातावरण में विकसित हुए हैं।
      </>
    ),
  },
  {
    content: (
      <>
        अनेक{" "}
        <strong className="font-semibold text-[#181E1A]">पारिस्थितिकी सेवाएं (ecosystem services)</strong>{" "}
        प्रदान करती हैं – भूजल पुनर्भरण, नदियों, धाराओं, जल निकायों और पवित्र उपवनों (ओरण/बनी) को बनाए रखना, मरुस्थलीकरण नियंत्रण, ईंधन, चराई व चारा, और कृषि।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">
          महत्वपूर्ण पेयजल व सिंचाई जलग्रहण क्षेत्रों
        </strong>{" "}
        को समाहित करती हैं जो हमारे शहरों, कस्बों और गांवों का भरण-पोषण करते हैं।
      </>
    ),
  },
  {
    content: (
      <>
        अस्तित्व के संकट में हैं और रोजगार के झूठे वादों व अल्पकालिक लाभ के लिए खनन द्वारा तबाह की जा रही हैं, जिससे गंभीर स्वास्थ्य संकट,{" "}
        <strong className="font-semibold text-[#181E1A]">सिलिकोसिस (silicosis)</strong> जैसी असाध्य बीमारियाँ और पर्यावरणीय विनाश हो रहा है।
      </>
    ),
  },
  {
    content: (
      <>
        <strong className="font-semibold text-[#181E1A]">
          रियल एस्टेट और शहरी बुनियादी ढांचे के विस्तार
        </strong>{" "}
        से भी गंभीर खतरे में हैं।
      </>
    ),
  },
  {
    content: (
      <>
        और{" "}
        <strong className="font-semibold text-[#181E1A]">पांचवीं अनुसूची (Schedule 5) क्षेत्रों</strong>{" "}
        सहित नागरिकों की कीमत पर{" "}
        <strong className="font-semibold text-[#181E1A]">अलोकतांत्रिक शासन</strong> से प्रभावित हैं।
      </>
    ),
  },
  {
    content: (
      <>
        दिल्ली, हरियाणा, राजस्थान और गुजरात में फैले{" "}
        <strong className="font-semibold text-[#181E1A]">64 से अधिक जिलों</strong> (यूपी व एमपी के हिस्सों सहित) को कवर करती हैं।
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

export const CHARTER_DEMANDS_EN: DemandItemData[] = [
  {
    id: 1,
    title: "No height-based criteria.",
    paragraphs: [
      <>
        Height cannot be a criteria to delineate the Aravallis, as it will exclude{" "}
        <strong className="font-semibold text-[#181E1A]">
          thousands and lakhs of low hills below 30m, and below 100m
        </strong>
        .
      </>,
      <>
        All the hills and entire hills (including lower and upper slopes) must be identified as Aravallis and protected, including{" "}
        <strong className="font-semibold text-[#181E1A]">
          all hills below 100m and low hills below 30m
        </strong>
        .
      </>,
    ],
  },
  {
    id: 2,
    title: "Identify deemed forests as per dictionary meaning, with realistic criteria.",
    paragraphs: [
      <>
        Aravalli states, especially Haryana and Rajasthan, must complete the exercise to identify all the non-notified Aravalli areas as{" "}
        <strong className="font-semibold text-[#181E1A]">deemed forests</strong>, as per SC orders.
      </>,
      <>
        Aravalli forest types of dry deciduous and tropical thorn forests rarely reach 40% canopy cover. The current Haryana deemed forest cover threshold of 40% is exclusionary and leaves out large tracts of Aravallis, and must be expanded to include all Aravalli{" "}
        <strong className="font-semibold text-[#181E1A]">gair mumkin pahar</strong> areas including scrub and open forests (
        <strong className="font-semibold text-[#181E1A]">0 to 40% crown cover</strong>).
      </>,
    ],
  },
  {
    id: 3,
    title: "Respect and incorporate existing approaches.",
    paragraphs: [
      <>
        Each state and region has evolved its own process to identify the Aravallis, often under court adjudication. For example – Delhi has the SC-mandated{" "}
        <strong className="font-semibold text-[#181E1A]">‘morphological ridge’</strong>, the{" "}
        <strong className="font-semibold text-[#181E1A]">Aravalli Notification 1992</strong> &amp; NCR areas have{" "}
        <strong className="font-semibold text-[#181E1A]">gair mumkin pahar</strong> and other revenue terms, and Rajasthan has the{" "}
        <strong className="font-semibold text-[#181E1A]">3 degree approach</strong> evolved by the Forest Survey of India (FSI) and implemented under SC adjudication.
      </>,
      <>
        These regional/local approaches to identify the Aravallis that have served reasonably well (and are sometimes resisted by mining and real estate stakeholders and also state governments) must also be continued to be used, in addition to any common approach for the entire Aravallis, which common approach could be used in addition to the local approaches, rather than substitute them.
      </>,
    ],
  },
  {
    id: 4,
    title: "No real estate in the Aravallis.",
    introParagraphs: [
      <>
        Aravallis are too precious to be sacrificed for real estate, which is an increasing threat in the Delhi NCR and around Jaipur, Udaipur, and other towns. Aravallis in Faridabad and Gurgaon (Haryana) have hundreds of illegal farmhouses and resorts that need to be removed, while Udaipur and Jaipur Aravallis are littered with real estate and resort projects. We strongly recommend:
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">Prohibit construction.</strong> All construction, including commercial, industrial, residential, and tourism-oriented real estate, be prohibited in the Aravallis.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Zone Aravallis in masterplans.</strong> Master plans for cities should be amended to reflect these prohibitions on construction in the Aravallis.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Zone Aravallis in countryside.</strong> Regions around cities are particularly at risk – and restrictions on construction in the Aravallis in these zones should also be included in master plans or regional plans.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          Retain 0.5% limit on construction in the NCR Regional Plan 2041.
        </strong>{" "}
        The <strong className="font-semibold text-[#181E1A]">0.5% limit</strong> on construction in the Aravallis in the Regional Plan 2021, via the{" "}
        <strong className="font-semibold text-[#181E1A]">Natural Conservation Zone (NCZ)</strong>, must be retained as is in the new Regional Plan 2041 which is currently under finalization by the NCR Planning Board.
      </>,
      <>
        Apply NCR-style <strong className="font-semibold text-[#181E1A]">0.5% limit</strong> on construction via the Natural Conservation Zone (NCZ) in the Regional Plan 2021 and draft RP2041 across the entire Aravalli range, especially around towns and cities, with a complete freeze on commercial real estate and property/asset creation.
      </>,
    ],
  },
  {
    id: 5,
    title: "Assess environmental and human impacts and costs of haphazard and unsafe mining.",
    introParagraphs: [
      <>
        Haphazard mining has ravaged the Aravallis and directly led to the Supreme Court bans in Delhi, Haryana, and Rajasthan over the last 4 decades. The impact of mining is much beyond the official mining lease areas – including illegal mining, dumping of mulba/mining wastes, and abandoned &amp; unrestored mining-degraded areas, and can be up to{" "}
        <strong className="font-semibold text-[#181E1A]">five to ten times more</strong> than the official lease area.
      </>,
      <>
        Mining causes cracked houses and schools, dust pollution, crop &amp; cattle losses, restricts grazing, reduced drinking and irrigation water availability and contamination and displacement, and destroys livelihoods based on land and forests and forces people into insecure daily wage work. Roads are broken, dumpers run amok and cause dust pollution and accidents.
      </>,
      <>
        Mining comes with a spread of bribing, bottle, bullying, and bullet culture and adversely affects everyday life. The havoc and destruction from mining is so high that residents in the Aravalli areas are by and large rejecting the idea of mining their hills. This is reflected in the hundreds of community campaigns, and also complaints &amp; challenges at the executive and court level against mines and mining, as well as suo moto actions of the courts.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          Before allowing any further mining or renewing and issuing new licences, we demand:
        </strong>
      </>,
    ],
    subBullets: [
      <>
        A baseline be prepared of the entire Aravallis with{" "}
        <strong className="font-semibold text-[#181E1A]">
          high-resolution (sub-meter) satellite imagery
        </strong>{" "}
        to show the extent of mined areas and mining-impacted areas, and accessible publicly.
      </>,
      <>
        Followed by a <strong className="font-semibold text-[#181E1A]">LiDAR survey</strong> to identify all mining-impacted areas in 3D.
      </>,
      <>
        Assess all mined areas to calculate the{" "}
        <strong className="font-semibold text-[#181E1A]">
          precise extent of legal mining and illegal mining (area &amp; depth)
        </strong>{" "}
        and the volume of illegally mined material (in cum).
      </>,
      <>
        Conduct a cumulative survey of the mines to identify the key risks, dangers, and concerns to human health and habitation, aquifers and streams/rivers, forest cover, wildlife, grazing areas, etc., and a cumulative impact assessment.
      </>,
      <>
        Do an ex ante impact assessment on human health and livelihoods and environmental loss and damage of a few key mines.
      </>,
      <>
        Develop a protocol of safeguards that can be enforced to reduce the human and ecological costs of mining.
      </>,
      <>
        Review all court cases pending in district courts, High Courts, NGT, and Supreme Court – to identify the key concerns for which communities have sought relief – and address those concerns.
      </>,
    ],
  },
  {
    id: 6,
    title: "Earmark almost entire Aravallis as NO GO Areas for mining.",
    introParagraphs: [
      <>
        Current mining leases are granted on the basis of mineral presence. These licences do not take into account the presence and impact on wildlife, their habitats, breeding zones, wildlife corridors, forest cover, aquifers, catchment of streams and rivers, sacred groves, pilgrimage sites and other sites of cultural importance, and presence of village habitation – homes, schools, roads, etc. In short, there is no effective environmental, cultural, health, and social impact assessment and mitigation plan. In this context, we recommend the following:
      </>,
    ],
    subLead: (
      <>
        Develop a comprehensive list of factors, any of which if present, would qualify an area as no-go for mining, including, but not limited to the following:
      </>
    ),
    subBullets: [
      <>Important wildlife habitats for specific species.</>,
      <>Wildlife corridors for tigers, leopards, and other animals.</>,
      <>Important bird habitats.</>,
      <>Migratory bird flyways.</>,
      <>Important breeding zones for rare, threatened, or endangered birds.</>,
      <>
        Seasonal bird habitats for winter and summer birds – such as water bodies and their surrounding hills for winter visitors, natural forest patches for summer visitors, and especially for rare, threatened, or endangered birds.
      </>,
      <>
        Patches of Aravallis with relatively high presence of butterflies, insects, reptiles, as well as any rare, threatened, endangered, or endemic species.
      </>,
      <>
        Patches of good-quality forests and examples of different forest types (Aravallis have at least{" "}
        <strong className="font-semibold text-[#181E1A]">15–20 forest types/sub-types</strong>).
      </>,
      <>
        Areas with presence of relatively rare plant species (trees, shrubs, herbs, or climbers), and high concentration of plants.
      </>,
      <>Natural grasslands.</>,
      <>Sacred groves, large and small.</>,
      <>Critical groundwater recharge aquifer zones.</>,
      <>Pilgrimage sites and other sites of cultural importance.</>,
      <>Presence of village habitation – homes, schools, etc.</>,
    ],
    paragraphs: [
      <>
        Develop a protocol for screening and assessing whether a site proposed for mining should be included in a No-Go area.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Include drinking water catchments.</strong>{" "}
        The Aravallis are the primary source of surface water flows and aquifer recharge of groundwater for cities, towns, and villages. For example, Jaipur, Ajmer &amp; Beawar, etc. depend heavily on water supply from rivers and tanks fed by Aravalli catchments, e.g., the{" "}
        <strong className="font-semibold text-[#181E1A]">
          Banas, Khari, and Dai rivers feeding the Bisalpur dam
        </strong>
        , and the Neem ka Thana area dependent on{" "}
        <strong className="font-semibold text-[#181E1A]">
          Girijan river feeding the Boochara dam
        </strong>
        . Inflows in both dams have declined largely due to mining in their catchments. Smaller towns and villages also depend on their local catchments for replenishing tanks and wells and their aquifers. Mining in these drinking water supply catchments destroys the streams and aquifers.{" "}
        <strong className="font-semibold text-[#181E1A]">
          All drinking water catchments, large and small, must be identified and included in the no-go prohibited zone for mining.
        </strong>
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          Impact on Aravalli foothill lakes due to mining.
        </strong>{" "}
        Aravalli foothills have numerous cities that depended on small and large lakes for their water security. Many of these lakes have dried due to reduced and depleted water flows, largely due to mining blocking the streams and disposal of mining muck and debris. E.g., Jaipur –{" "}
        <strong className="font-semibold text-[#181E1A]">Galta talab</strong> (3 upstream feeder ponds dried up), and{" "}
        <strong className="font-semibold text-[#181E1A]">Sambhar Lake Ramsar site</strong> has reduced inflows as the Menda river from Ajitgarh and Rupangarh river from Kishangarh that feed the lake have reduced flows.{" "}
        <strong className="font-semibold text-[#181E1A]">
          Lake submergence areas, buffer zones, and catchments must be in the prohibited mining no-go zones.
        </strong>
      </>,
      <>
        Despite the mining bans, existing mining has created so much havoc that we shudder to think what increase in damage the mining leases in the pipeline will cause. Currently, for example, even the buffer zone of the{" "}
        <strong className="font-semibold text-[#181E1A]">Sariska Tiger Reserve</strong> has not been spared from mining.
      </>,
      <>
        We submit that an assessment be made of all the ecological and environmental factors to identify areas which should be no-go areas for mining.
      </>,
      <>
        Similarly, mining leases should not be given near human habitations – including homes, schools, etc. The current minimum distance norms (currently around 300m) should be increased to{" "}
        <strong className="font-semibold text-[#181E1A]">500 to 1000 m</strong> depending on the intensity of mining.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          Almost the entire Aravalli areas in every tehsil should be designated as a No-Go Zone for mining
        </strong>
        , thereby ensuring the protection of this ecologically critical Aravalli landscape.
      </>,
      <>
        Within the few percent of remaining Aravallis, mining licences should only be allowed with strict environmental and safety safeguards, after a full assessment of environmental costs.
      </>,
      <>
        Panchayats should be allowed to designate their panchayat area as no-go areas if they so desire.
      </>,
      <>There should be an annual 3-party audit of all these norms and guidelines.</>,
    ],
  },
  {
    id: 7,
    title: "PESA Enforcement.",
    paragraphs: [
      <>
        Gram Sabhas and Adivasi communities should be recognised as partners in protecting, restoring, and managing the Aravalli&apos;s forests, water sources, grazing lands, and sacred groves.
      </>,
      <>
        No mining or quarrying should be allowed in{" "}
        <strong className="font-semibold text-[#181E1A]">Scheduled 5 areas</strong> without the prior, informed recommendation or consent of the concerned Gram Sabha, as required under the{" "}
        <strong className="font-semibold text-[#181E1A]">
          Panchayats (Extension to the Scheduled Areas) (PESA) Act, 1996
        </strong>{" "}
        and the{" "}
        <strong className="font-semibold text-[#181E1A]">Forest Rights Act, 2006</strong>, as reiterated by the SC in the recent judgement (
        <strong className="font-semibold text-[#181E1A]">18.11.2026 – Bibol Toppo</strong>).
      </>,
      <>
        Panchayats in Schedule 5 areas should be allowed to designate their panchayat area as no-go areas for mining if they so desire.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">Community Forest Rights (CFRs)</strong> under the Forest Rights Act, 2006 should be implemented extensively in a time-bound manner.
      </>,
      <>
        Conservation measures shall not be used to evict communities or restrict their customary access and livelihoods.
      </>,
    ],
  },
  {
    id: 8,
    title: "Audit and targeted use of District Mining Fund Trust (DMFT).",
    introParagraphs: [
      <>
        Pradhan Mantri Khanij Kshetra Kalyan Yojana (PMKKKY) guidelines of the Centre (2024) require at least{" "}
        <strong className="font-semibold text-[#181E1A]">70% of DMFT funds</strong> must go to affected mining areas that directly affect the well-being of mining-affected communities. Rajasthan has issued DMFT 2025 rules to implement the same. However, in field consultations it has emerged that fund usage is spread over large areas rather than concentrated in the actual mining-impacted villages, and decision-making is restricted to the district levels only.
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">Priority to mining-impacted villages.</strong>{" "}
        The majority of the district mining fund should be earmarked for hamlets, villages, and panchayats directly impacted by mining.
      </>,
      <>
        Special provision should be made for health screening and care of workers and impacted communities.
      </>,
      <>Affected Gram Sabhas should be involved in planning and deciding on the use of funds.</>,
      <>
        DMFT projects in Scheduled 5 Areas and mining-affected villages should be planned with, and approved by, the Gram Sabha.
      </>,
      <>
        An annual financial and social audit of the use of the mining fund must assess the extent of funds that are used in the mining-impacted villages, versus broader areas as is required by central government norms.
      </>,
    ],
  },
  {
    id: 9,
    title: "Labour safeguards and social audit.",
    introParagraphs: [
      <>
        While causing cracked houses and schools, dust pollution, crop losses, restricted grazing, reduced drinking and irrigation water availability and contamination, and displacement, mining destroys livelihoods based on land and forests and forces people into insecure daily wage work. The labour provided by mining is hazardous, short-lived, and the health hazards of{" "}
        <strong className="font-semibold text-[#181E1A]">silicosis, TB, and asthma</strong> outweigh the wage benefits. With the advent of more and more machines, the number of workers employed is also coming down.
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          Privatised profits and socialized costs.
        </strong>{" "}
        Mining is a high-value activity where large profits go to mine operators and rents to the bureaucratic-political class, while the low wages, health and environmental costs, and risks are borne by the workers and local communities.
      </>,
    ],
    subBullets: [
      <>
        Workers should be ensured living wages (better than minimum), secure contracts, and social security.
      </>,
      <>Safety gear and safe mining practices.</>,
      <>
        Health screening, health facilities, and insurance cover, and compensation for occupational diseases.
      </>,
      <>
        There should be an annual third-party mandatory social audit of mines to report compliance.
      </>,
    ],
  },
];

export const CHARTER_DEMANDS_HI: DemandItemData[] = [
  {
    id: 1,
    title: "ऊंचाई आधारित कोई मानदंड नहीं।",
    paragraphs: [
      <>
        अरावली के सीमांकन के लिए ऊंचाई कोई मानदंड नहीं हो सकती, क्योंकि इससे{" "}
        <strong className="font-semibold text-[#181E1A]">
          30 मीटर और 100 मीटर से कम ऊंचाई की हजारों-लाखों पहाड़ियाँ
        </strong>{" "}
        बाहर हो जाएँगी।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          100 मीटर से कम की सभी पहाड़ियों और 30 मीटर से कम की छोटी पहाड़ियों
        </strong>{" "}
        सहित सभी पहाड़ियों और पूरी पहाड़ियों (निचली और ऊपरी ढलानों सहित) को अरावली के रूप में चिन्हित कर संरक्षित किया जाए।
      </>,
    ],
  },
  {
    id: 2,
    title: "शब्दकोश के अर्थ के अनुसार यथार्थवादी मानदंडों के साथ डीम्ड वनों (deemed forests) की पहचान।",
    paragraphs: [
      <>
        अरावली राज्यों, विशेषकर हरियाणा और राजस्थान को सुप्रीम कोर्ट के आदेशों के अनुसार सभी गैर-अधिसूचित अरावली क्षेत्रों को{" "}
        <strong className="font-semibold text-[#181E1A]">डीम्ड वन (deemed forests)</strong> के रूप में चिन्हित करने की प्रक्रिया पूरी करनी होगी।
      </>,
      <>
        शुष्क पर्णपाती और उष्णकटिबंधीय कांटेदार अरावली वन प्रकार शायद ही कभी 40% कैनोपी कवर तक पहुँचते हैं। हरियाणा की वर्तमान 40% डीम्ड वन आवरण सीमा बहिष्कार करने वाली है और अरावली के बड़े हिस्से को छोड़ देती है, इसलिए झाड़ी और खुले वनों (
        <strong className="font-semibold text-[#181E1A]">0 से 40% क्राउन कवर</strong>) सहित सभी अरावली{" "}
        <strong className="font-semibold text-[#181E1A]">गैर मुमकिन पहाड़</strong> क्षेत्रों को इसमें शामिल करने के लिए इसका विस्तार किया जाना चाहिए।
      </>,
    ],
  },
  {
    id: 3,
    title: "विद्यमान पहचान प्रक्रियाओं का सम्मान व समावेश।",
    paragraphs: [
      <>
        प्रत्येक राज्य और क्षेत्र ने अक्सर न्यायिक निर्णयों के तहत अरावली की पहचान के लिए अपनी प्रक्रिया विकसित की है। उदाहरण के लिए – दिल्ली में सुप्रीम कोर्ट द्वारा अनिवार्य{" "}
        <strong className="font-semibold text-[#181E1A]">‘morphological ridge’</strong>,{" "}
        <strong className="font-semibold text-[#181E1A]">अरावली अधिसूचना 1992</strong> व एनसीआर क्षेत्रों में{" "}
        <strong className="font-semibold text-[#181E1A]">गैर मुमकिन पहाड़</strong> और अन्य राजस्व शब्द, और राजस्थान में भारतीय वन सर्वेक्षण (FSI) द्वारा विकसित तथा सुप्रीम कोर्ट के तहत लागू{" "}
        <strong className="font-semibold text-[#181E1A]">3 degree approach</strong> शामिल हैं।
      </>,
      <>
        अरावली की पहचान के इन क्षेत्रीय/स्थानीय तरीकों का, जिन्होंने काफी अच्छा काम किया है (और जिनका कभी-कभी खनन व रियल एस्टेट हितधारकों तथा राज्य सरकारों द्वारा विरोध किया जाता है), संपूर्ण अरावली के लिए किसी भी साझा दृष्टिकोण के अतिरिक्त उपयोग जारी रखा जाना चाहिए; साझा दृष्टिकोण को स्थानीय तरीकों के विकल्प के बजाय उनके पूरक के रूप में उपयोग किया जाना चाहिए।
      </>,
    ],
  },
  {
    id: 4,
    title: "अरावली में रियल एस्टेट पर रोक।",
    introParagraphs: [
      <>
        अरावली इतनी अनमोल है कि इसे रियल एस्टेट की भेंट नहीं चढ़ाया जा सकता, जो दिल्ली-एनसीआर और जयपुर, उदयपुर तथा अन्य कस्बों के आसपास बढ़ता खतरा है। फरीदाबाद और गुरुग्राम (हरियाणा) में सैकड़ों अवैध फार्महाउस और रिसॉर्ट हैं जिन्हें हटाया जाना आवश्यक है, जबकि उदयपुर और जयपुर की अरावली रियल एस्टेट व रिसॉर्ट परियोजनाओं से भरी पड़ी है। हम पुरजोर सिफारिश करते हैं:
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">निर्माण प्रतिबंधित करें।</strong> अरावली में व्यावसायिक, औद्योगिक, आवासीय और पर्यटन उन्मुख रियल एस्टेट सहित सभी निर्माणों पर रोक लगाई जाए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">मास्टर प्लान में अरावली की जोनिंग करें।</strong> अरावली में निर्माण पर इन प्रतिबंधों को दर्शाने के लिए शहरों के मास्टर प्लान में संशोधन किया जाए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">ग्रामीण/बाहरी क्षेत्रों में अरावली की जोनिंग करें।</strong> शहरों के आसपास के क्षेत्र विशेष रूप से जोखिम में हैं – इन क्षेत्रों में अरावली में निर्माण पर प्रतिबंध को मास्टर प्लान या क्षेत्रीय योजनाओं में भी शामिल किया जाए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          एनसीआर क्षेत्रीय योजना 2041 में निर्माण पर 0.5% सीमा बनाए रखें।
        </strong>{" "}
        क्षेत्रीय योजना 2021 में{" "}
        <strong className="font-semibold text-[#181E1A]">प्राकृतिक संरक्षण क्षेत्र (NCZ)</strong> के माध्यम से अरावली में निर्माण पर{" "}
        <strong className="font-semibold text-[#181E1A]">0.5% सीमा</strong> को एनसीआर प्लानिंग बोर्ड द्वारा अंतिम रूप दी जा रही नई क्षेत्रीय योजना 2041 में यथावत रखा जाए।
      </>,
      <>
        व्यावसायिक रियल एस्टेट व संपत्ति निर्माण पर पूर्ण रोक के साथ, विशेष रूप से कस्बों व शहरों के आसपास, संपूर्ण अरावली श्रृंखला में क्षेत्रीय योजना 2021 और ड्राफ्ट RP2041 की तर्ज पर प्राकृतिक संरक्षण क्षेत्र (NCZ) के माध्यम से{" "}
        <strong className="font-semibold text-[#181E1A]">0.5% सीमा</strong> लागू की जाए।
      </>,
    ],
  },
  {
    id: 5,
    title: "अव्यवस्थित व असुरक्षित खनन के पर्यावरणीय व मानवीय प्रभावों तथा लागतों का आकलन।",
    introParagraphs: [
      <>
        अव्यवस्थित खनन ने अरावली को तबाह कर दिया है, जिसके कारण पिछले 4 दशकों में दिल्ली, हरियाणा और राजस्थान में सुप्रीम कोर्ट को प्रतिबंध लगाने पड़े। खनन का प्रभाव आधिकारिक खनन पट्टा क्षेत्रों से कहीं अधिक है – जिसमें अवैध खनन, मलबा/खनन अपशिष्ट डालना और परित्यक्त व गैर-पुनर्स्थापित खनन-क्षरण क्षेत्र शामिल हैं, और यह आधिकारिक पट्टा क्षेत्र से{" "}
        <strong className="font-semibold text-[#181E1A]">पांच से दस गुना अधिक</strong> हो सकता है।
      </>,
      <>
        खनन से घरों और स्कूलों में दरारें पड़ती हैं, धूल प्रदूषण, फसल व मवेशी हानि होती है, चराई सीमित होती है, पेयजल व सिंचाई जल की उपलब्धता घटती है और जल प्रदूषण व विस्थापन होता है, और यह भूमि व वनों पर आधारित आजीविका नष्ट कर लोगों को असुरक्षित दिहाड़ी मजदूरी में धकेलता है। सड़कें टूट जाती हैं, डंपर बेकाबू होकर धूल प्रदूषण व दुर्घटनाएं करते हैं।
      </>,
      <>
        खनन के साथ रिश्वत, शराब, दादागीरी और गोली संस्कृति फैलती है और दैनिक जीवन पर प्रतिकूल प्रभाव पड़ता है। खनन से होने वाली तबाही इतनी अधिक है कि अरावली क्षेत्रों के निवासी अपनी पहाड़ियों में खनन के विचार को नकार रहे हैं। यह सैकड़ों सामुदायिक अभियानों, खदानों के खिलाफ कार्यपालिका व अदालत स्तर पर शिकायतों व चुनौतियों तथा अदालतों की स्वतः संज्ञान कार्रवाइयों में झलकता है।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          आगे किसी भी खनन की अनुमति देने या नवीनीकरण व नए लाइसेंस जारी करने से पहले, हमारी मांग है:
        </strong>
      </>,
    ],
    subBullets: [
      <>
        खनन क्षेत्रों और खनन प्रभावित क्षेत्रों की सीमा दिखाने के लिए{" "}
        <strong className="font-semibold text-[#181E1A]">
          उच्च-रिज़ॉल्यूशन (सब-मीटर) उपग्रह इमेजरी
        </strong>{" "}
        के साथ संपूर्ण अरावली का एक बेसलाइन तैयार किया जाए, और इसे सार्वजनिक रूप से सुलभ बनाया जाए।
      </>,
      <>
        इसके बाद 3D में सभी खनन प्रभावित क्षेत्रों की पहचान करने के लिए{" "}
        <strong className="font-semibold text-[#181E1A]">LiDAR सर्वेक्षण</strong> कराया जाए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          वैध खनन और अवैध खनन की सटीक सीमा (क्षेत्र व गहराई)
        </strong>{" "}
        तथा अवैध रूप से खनन की गई सामग्री की मात्रा (घन मीटर में) की गणना करने के लिए सभी खनन क्षेत्रों का आकलन किया जाए।
      </>,
      <>
        मानव स्वास्थ्य व बस्तियों, जलभृतों व धाराओं/नदियों, वनावरण, वन्यजीवों, चराई क्षेत्रों आदि के लिए प्रमुख जोखिमों, खतरों व चिंताओं की पहचान करने हेतु खदानों का संचयी सर्वेक्षण और संचयी प्रभाव आकलन किया जाए।
      </>,
      <>
        कुछ प्रमुख खदानों के मानव स्वास्थ्य, आजीविका और पर्यावरणीय नुकसान व क्षति पर पूर्व-प्रभाव (ex ante) आकलन किया जाए।
      </>,
      <>
        खनन की मानवीय और पारिस्थितिक लागतों को कम करने के लिए लागू किए जा सकने वाले सुरक्षा मानकों का एक प्रोटोकॉल विकसित किया जाए।
      </>,
      <>
        जिला अदालतों, उच्च न्यायालयों, एनजीटी और सुप्रीम कोर्ट में लंबित सभी अदालती मामलों की समीक्षा कर उन प्रमुख चिंताओं की पहचान की जाए जिनके लिए समुदायों ने राहत मांगी है – और उनका समाधान किया जाए।
      </>,
    ],
  },
  {
    id: 6,
    title: "लगभग संपूर्ण अरावली को खनन के लिए पूर्णतः प्रतिबंधित (NO GO) क्षेत्र घोषित करना।",
    introParagraphs: [
      <>
        वर्तमान खनन पट्टे केवल खनिज उपस्थिति के आधार पर दिए जाते हैं। ये लाइसेंस वन्यजीवों, उनके आवासों, प्रजनन क्षेत्रों, वन्यजीव गलियारों, वनावरण, जलभृतों, धाराओं व नदियों के जलग्रहण, पवित्र उपवनों, तीर्थ स्थलों व अन्य सांस्कृतिक महत्व के स्थलों, और ग्रामीण बस्तियों – घरों, स्कूलों, सड़कों आदि पर प्रभाव को ध्यान में नहीं रखते। संक्षेप में, कोई प्रभावी पर्यावरणीय, सांस्कृतिक, स्वास्थ्य और सामाजिक प्रभाव आकलन व शमन योजना नहीं है। इस संदर्भ में, हम निम्नलिखित सिफारिश करते हैं:
      </>,
    ],
    subLead: (
      <>
        कारकों की एक व्यापक सूची विकसित की जाए, जिनमें से किसी के भी मौजूद होने पर वह क्षेत्र खनन के लिए नो-गो माना जाए, जिसमें निम्नलिखित शामिल हैं लेकिन इन्हीं तक सीमित नहीं:
      </>
    ),
    subBullets: [
      <>विशिष्ट प्रजातियों के लिए महत्वपूर्ण वन्यजीव आवास।</>,
      <>बाघों, तेंदुओं और अन्य जानवरों के लिए वन्यजीव गलियारे।</>,
      <>महत्वपूर्ण पक्षी आवास।</>,
      <>प्रवासी पक्षियों के उड़ान मार्ग (flyways)।</>,
      <>दुर्लभ, संकटग्रस्त या लुप्तप्राय पक्षियों के लिए महत्वपूर्ण प्रजनन क्षेत्र।</>,
      <>
        सर्दियों और गर्मियों के पक्षियों के लिए मौसमी पक्षी आवास – जैसे शीतकालीन प्रवासियों के लिए जल निकाय व आसपास की पहाड़ियाँ, ग्रीष्मकालीन प्रवासियों के लिए प्राकृतिक वन खंड, और विशेष रूप से दुर्लभ, संकटग्रस्त या लुप्तप्राय पक्षियों के लिए।
      </>,
      <>
        तितलियों, कीटों, सरीसृपों की अपेक्षाकृत उच्च उपस्थिति वाले अरावली के हिस्से, साथ ही कोई भी दुर्लभ, संकटग्रस्त, लुप्तप्राय या स्थानिक प्रजाति।
      </>,
      <>
        अच्छी गुणवत्ता वाले वनों के हिस्से और विभिन्न वन प्रकारों के उदाहरण (अरावली में कम से कम{" "}
        <strong className="font-semibold text-[#181E1A]">15–20 वन प्रकार/उप-प्रकार</strong> हैं)।
      </>,
      <>
        अपेक्षाकृत दुर्लभ पौधों की प्रजातियों (पेड़, झाड़ियाँ, जड़ी-बूटियाँ या लताएं) की उपस्थिति और पौधों की उच्च सांद्रता वाले क्षेत्र।
      </>,
      <>प्राकृतिक घास के मैदान।</>,
      <>बड़े और छोटे पवित्र उपवन (ओरण/बनी)।</>,
      <>महत्वपूर्ण भूजल पुनर्भरण जलभृत क्षेत्र।</>,
      <>तीर्थ स्थल और सांस्कृतिक महत्व के अन्य स्थल।</>,
      <>ग्रामीण बस्तियों की उपस्थिति – घर, स्कूल आदि।</>,
    ],
    paragraphs: [
      <>
        यह जांचने और आकलन करने के लिए एक प्रोटोकॉल विकसित किया जाए कि खनन के लिए प्रस्तावित स्थल को नो-गो क्षेत्र में शामिल किया जाना चाहिए या नहीं।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">पेयजल जलग्रहण क्षेत्रों को शामिल करें।</strong>{" "}
        अरावली शहरों, कस्बों और गांवों के लिए सतही जल प्रवाह और भूजल पुनर्भरण का प्राथमिक स्रोत है। उदाहरण के लिए, जयपुर, अजमेर व ब्यावर आदि अरावली जलग्रहणों से पोषित नदियों व तालाबों पर अत्यधिक निर्भर हैं, जैसे{" "}
        <strong className="font-semibold text-[#181E1A]">बीसलपुर बांध को भरने वाली बनास, खारी और डाई नदियाँ</strong>, तथा नीम का थाना क्षेत्र{" "}
        <strong className="font-semibold text-[#181E1A]">बूचारा बांध को भरने वाली गिरिजन नदी</strong> पर निर्भर है। दोनों बांधों में जल प्रवाह मुख्य रूप से उनके जलग्रहणों में खनन के कारण घटा है। छोटे कस्बे और गांव भी अपने तालाबों, कुओं और जलभृतों को भरने के लिए स्थानीय जलग्रहणों पर निर्भर हैं। इन पेयजल आपूर्ति जलग्रहणों में खनन धाराओं व जलभृतों को नष्ट करता है।{" "}
        <strong className="font-semibold text-[#181E1A]">
          बड़े और छोटे सभी पेयजल जलग्रहण क्षेत्रों की पहचान कर उन्हें खनन के लिए प्रतिबंधित नो-गो जोन में शामिल किया जाना चाहिए।
        </strong>
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          खनन के कारण अरावली की तलहटी वाली झीलों पर प्रभाव।
        </strong>{" "}
        अरावली की तलहटी में कई शहर अपनी जल सुरक्षा के लिए छोटी व बड़ी झीलों पर निर्भर थे। मुख्य रूप से खनन द्वारा धाराओं को अवरुद्ध करने और खनन मलबे के निपटान के कारण जल प्रवाह घटने से इनमें से कई झीलें सूख गई हैं। जैसे जयपुर –{" "}
        <strong className="font-semibold text-[#181E1A]">गलता तालाब</strong> (ऊपरी 3 पोषक तालाब सूख गए), और{" "}
        <strong className="font-semibold text-[#181E1A]">सांभर झील रामसर स्थल</strong> में जल प्रवाह घटा है क्योंकि अजीतगढ़ से मेंढा नदी और किशनगढ़ से रूपनगढ़ नदी में प्रवाह कम हो गया है।{" "}
        <strong className="font-semibold text-[#181E1A]">
          झील के डूब क्षेत्र, बफर जोन और जलग्रहण क्षेत्र खनन के लिए प्रतिबंधित नो-गो जोन में होने चाहिए।
        </strong>
      </>,
      <>
        खनन प्रतिबंधों के बावजूद, मौजूदा खनन ने इतनी तबाही मचाई है कि पाइपलाइन में मौजूद खनन पट्टों से नुकसान कितना बढ़ेगा, यह सोचकर ही सिहरन होती है। उदाहरण के लिए, वर्तमान में{" "}
        <strong className="font-semibold text-[#181E1A]">सरिस्का टाइगर रिजर्व</strong> के बफर जोन तक को खनन से नहीं बख्शा गया है।
      </>,
      <>
        हम निवेदन करते हैं कि खनन के लिए नो-गो क्षेत्रों की पहचान हेतु सभी पारिस्थितिक और पर्यावरणीय कारकों का आकलन किया जाए।
      </>,
      <>
        इसी तरह, मानव बस्तियों – घरों, स्कूलों आदि के पास खनन पट्टे नहीं दिए जाने चाहिए। वर्तमान न्यूनतम दूरी मानदंड (लगभग 300 मीटर) को खनन की तीव्रता के अनुसार{" "}
        <strong className="font-semibold text-[#181E1A]">500 से 1000 मीटर</strong> तक बढ़ाया जाना चाहिए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          प्रत्येक तहसील में लगभग संपूर्ण अरावली क्षेत्र को खनन के लिए नो-गो जोन घोषित किया जाना चाहिए
        </strong>
        , जिससे इस पारिस्थितिक रूप से महत्वपूर्ण अरावली परिदृश्य का संरक्षण सुनिश्चित हो सके।
      </>,
      <>
        शेष बचे कुछ प्रतिशत अरावली क्षेत्र में, पर्यावरणीय लागतों के पूर्ण आकलन के बाद, केवल सख्त पर्यावरणीय व सुरक्षा मानकों के साथ ही खनन लाइसेंस की अनुमति दी जानी चाहिए।
      </>,
      <>
        पंचायतों को यदि वे चाहें तो अपने पंचायत क्षेत्र को नो-गो क्षेत्र घोषित करने की अनुमति दी जानी चाहिए।
      </>,
      <>इन सभी मानदंडों और दिशानिर्देशों का वार्षिक त्रि-पक्षीय (3-party) ऑडिट होना चाहिए।</>,
    ],
  },
  {
    id: 7,
    title: "पेसा (PESA) कानून का क्रियान्वयन।",
    paragraphs: [
      <>
        ग्राम सभाओं और आदिवासी समुदायों को अरावली के वनों, जल स्रोतों, चरागाहों और पवित्र उपवनों के संरक्षण, पुनर्स्थापन और प्रबंधन में भागीदार के रूप में मान्यता दी जानी चाहिए।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          पंचायत (अनुसूचित क्षेत्रों तक विस्तार) (PESA) अधिनियम, 1996
        </strong>{" "}
        और{" "}
        <strong className="font-semibold text-[#181E1A]">वन अधिकार अधिनियम, 2006</strong> के तहत आवश्यक तथा हाल के सुप्रीम कोर्ट के निर्णय (
        <strong className="font-semibold text-[#181E1A]">18.11.2026 – बिबोल टोप्पो</strong>) में दोहराए गए अनुसार, संबंधित ग्राम सभा की पूर्व, सूचित सिफारिश या सहमति के बिना{" "}
        <strong className="font-semibold text-[#181E1A]">पांचवीं अनुसूची (Scheduled 5) क्षेत्रों</strong> में किसी भी खनन या उत्खनन की अनुमति नहीं दी जानी चाहिए।
      </>,
      <>
        पांचवीं अनुसूची क्षेत्रों में पंचायतों को यदि वे चाहें तो अपने पंचायत क्षेत्र को खनन के लिए नो-गो क्षेत्र घोषित करने की अनुमति दी जानी चाहिए।
      </>,
      <>
        वन अधिकार अधिनियम, 2006 के तहत{" "}
        <strong className="font-semibold text-[#181E1A]">सामुदायिक वन अधिकार (CFRs)</strong> को समयबद्ध तरीके से व्यापक रूप से लागू किया जाना चाहिए।
      </>,
      <>
        संरक्षण उपायों का उपयोग समुदायों को बेदखल करने या उनकी पारंपरिक पहुंच व आजीविका को सीमित करने के लिए नहीं किया जाएगा।
      </>,
    ],
  },
  {
    id: 8,
    title: "डिस्ट्रिक्ट मिनरल फंड ट्रस्ट (DMFT) का ऑडिट और लक्षित उपयोग।",
    introParagraphs: [
      <>
        केंद्र के प्रधानमंत्री खनिज क्षेत्र कल्याण योजना (PMKKKY) दिशानिर्देश (2024) के अनुसार{" "}
        <strong className="font-semibold text-[#181E1A]">DMFT निधि का कम से कम 70%</strong> उन प्रभावित खनन क्षेत्रों में जाना आवश्यक है जो खनन प्रभावित समुदायों के कल्याण को सीधे प्रभावित करते हैं। राजस्थान ने इसे लागू करने के लिए DMFT 2025 नियम जारी किए हैं। हालांकि, क्षेत्रीय परामर्शों में यह सामने आया है कि निधि का उपयोग वास्तविक खनन प्रभावित गांवों में केंद्रित होने के बजाय बड़े क्षेत्रों में फैला दिया जाता है, और निर्णय लेने की प्रक्रिया केवल जिला स्तर तक ही सीमित है।
      </>,
    ],
    subBullets: [
      <>
        <strong className="font-semibold text-[#181E1A]">खनन प्रभावित गांवों को प्राथमिकता।</strong>{" "}
        जिला खनन निधि का अधिकांश हिस्सा सीधे खनन प्रभावित ढाणियों, गांवों और पंचायतों के लिए आरक्षित किया जाना चाहिए।
      </>,
      <>
        श्रमिकों और प्रभावित समुदायों की स्वास्थ्य जांच व देखभाल के लिए विशेष प्रावधान किया जाना चाहिए।
      </>,
      <>
        निधि के उपयोग की योजना बनाने और निर्णय लेने में प्रभावित ग्राम सभाओं को शामिल किया जाना चाहिए।
      </>,
      <>
        पांचवीं अनुसूची क्षेत्रों और खनन प्रभावित गांवों में DMFT परियोजनाओं की योजना ग्राम सभा के साथ बनाई जानी चाहिए और उसके द्वारा अनुमोदित होनी चाहिए।
      </>,
      <>
        खनन निधि के उपयोग के वार्षिक वित्तीय और सामाजिक ऑडिट में यह आकलन किया जाना चाहिए कि केंद्र सरकार के मानदंडों के अनुसार व्यापक क्षेत्रों की तुलना में खनन प्रभावित गांवों में कितनी निधि उपयोग की गई।
      </>,
    ],
  },
  {
    id: 9,
    title: "श्रम सुरक्षा मानक और सामाजिक ऑडिट (social audit)।",
    introParagraphs: [
      <>
        घरों व स्कूलों में दरारें, धूल प्रदूषण, फसल नुकसान, प्रतिबंधित चराई, पेयजल व सिंचाई जल की कमी व प्रदूषण तथा विस्थापन पैदा करने के साथ-साथ, खनन भूमि व वनों पर आधारित आजीविका को नष्ट कर लोगों को असुरक्षित दिहाड़ी मजदूरी में धकेलता है। खनन द्वारा मिलने वाला श्रम खतरनाक और अल्पकालिक है, तथा{" "}
        <strong className="font-semibold text-[#181E1A]">सिलिकोसिस, टीबी और अस्थमा</strong> जैसे स्वास्थ्य खतरे मजदूरी के लाभ से कहीं अधिक हैं। अधिक से अधिक मशीनों के आने से नियोजित श्रमिकों की संख्या भी घट रही है।
      </>,
      <>
        <strong className="font-semibold text-[#181E1A]">
          निजीकृत मुनाफा और सामाजिकृत लागतें।
        </strong>{" "}
        खनन एक उच्च-मूल्य गतिविधि है जहाँ भारी मुनाफा खदान संचालकों के पास और किराया/लाभ नौकरशाही-राजनीतिक वर्ग के पास जाता है, जबकि कम मजदूरी, स्वास्थ्य व पर्यावरणीय लागत और जोखिम श्रमिकों व स्थानीय समुदायों को उठाने पड़ते हैं।
      </>,
    ],
    subBullets: [
      <>
        श्रमिकों को जीवन निर्वाह मजदूरी (न्यूनतम से बेहतर), सुरक्षित अनुबंध और सामाजिक सुरक्षा सुनिश्चित की जानी चाहिए।
      </>,
      <>सुरक्षा उपकरण और सुरक्षित खनन अभ्यास।</>,
      <>
        स्वास्थ्य जांच, स्वास्थ्य सुविधाएं व बीमा कवर, और व्यावसायिक रोगों के लिए मुआवजा।
      </>,
      <>
        अनुपालन की रिपोर्ट के लिए खदानों का अनिवार्य वार्षिक तृतीय-पक्ष सामाजिक ऑडिट होना चाहिए।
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

export function getCharterDemands(lang: Language): DemandItemData[] {
  return lang === "hi" ? CHARTER_DEMANDS_HI : CHARTER_DEMANDS_EN;
}
