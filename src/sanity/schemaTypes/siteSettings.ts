import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  groups: [
    { name: "hero", title: "Hero & Facts", default: true },
    { name: "navigation", title: "Navigation & CTAs" },
    { name: "coalition", title: "Coalition" },
    { name: "appeals", title: "Appeals & Email" },
    { name: "voices", title: "Citizen Voices" },
    { name: "participate", title: "Participate & Apps" },
    { name: "footer", title: "Footer & Social" },
  ],
  fields: [
    // ------------------------------------------------------------------------
    // Group 1: Hero & Facts
    // ------------------------------------------------------------------------
    defineField({
      name: "campaignTitle",
      title: "Campaign Title",
      type: "string",
      group: "hero",
      initialValue: "SAVE ARAVALLI",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "eyebrow",
      title: "Hero Eyebrow",
      type: "string",
      group: "hero",
      initialValue: "PUBLIC CITIZEN ARCHIVE · SUPREME COURT ARAVALLI MATTER",
    }),
    defineField({
      name: "heroHeadline",
      title: "Hero Headline",
      type: "string",
      group: "hero",
      initialValue: "Protect the Aravallis for future generations.",
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: "heroHeadlineHi",
      title: "Hero Headline (Hindi)",
      type: "string",
      group: "hero",
      description: "Optional Hindi headline. Falls back to English headline if empty.",
    }),
    defineField({
      name: "heroSubheadline",
      title: "Hero Subheadline",
      type: "text",
      rows: 3,
      group: "hero",
      initialValue:
        "Spanning over 64 districts across Delhi, Haryana, Rajasthan, Gujarat, and outliers in UP & MP, the Aravallis are our lifeline—yet face devastation from mining, real estate, and undemocratic governance. Stand with citizens and civic organisations demanding non-negotiable protection.",
    }),
    defineField({
      name: "heroSubheadlineHi",
      title: "Hero Subheadline (Hindi)",
      type: "text",
      rows: 3,
      group: "hero",
      description: "Optional Hindi subheadline. Falls back to English subheadline if empty.",
    }),
    defineField({
      name: "heroBackgroundImage",
      title: "Hero Background Image",
      type: "image",
      description:
        "A wide landscape or drone photo of the Aravalli Range works best. Renders full-bleed behind the hero with a dark-earthy readable gradient overlay.",
      group: "hero",
      options: { hotspot: true },
    }),
    defineField({
      name: "heroImage",
      title: "Hero Image (Legacy / Fallback)",
      type: "image",
      group: "hero",
      options: { hotspot: true },
    }),
    defineField({
      name: "elevationHeading",
      title: "Elevation Heading",
      type: "string",
      group: "hero",
      initialValue: "ELEVATION CUTOFF",
    }),
    defineField({
      name: "elevationCoords",
      title: "Elevation Coordinates",
      type: "string",
      group: "hero",
      initialValue: "24.1° N GUJARAT → 28.7° N DELHI",
    }),
    defineField({
      name: "elevationNote",
      title: "Elevation Note",
      type: "text",
      rows: 2,
      group: "hero",
      initialValue:
        "Low-elevation quartzite ridges act as groundwater recharge zones and wildlife corridors regardless of height.",
    }),
    defineField({
      name: "facts",
      title: "Hero Facts (Exactly 3)",
      type: "array",
      group: "hero",
      initialValue: [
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
      of: [
        {
          type: "object",
          fields: [
            defineField({ name: "label", title: "Label", type: "string", validation: (Rule) => Rule.required() }),
            defineField({ name: "detail", title: "Detail", type: "text", rows: 2, validation: (Rule) => Rule.required() }),
          ],
        },
      ],
      validation: (Rule) => Rule.min(3).max(3),
    }),
    defineField({
      name: "reportDeadlineNote",
      title: "Report Deadline Note",
      type: "string",
      group: "hero",
      initialValue: "Supreme Court Report Deadline: November 30, 2026",
    }),

    // ------------------------------------------------------------------------
    // Group 2: Navigation & CTAs
    // ------------------------------------------------------------------------
    defineField({
      name: "navbarAppealCtaLabel",
      title: "Navbar Appeal CTA Label",
      type: "string",
      group: "navigation",
      initialValue: "Send Appeal",
    }),
    defineField({
      name: "navbarClipCtaLabel",
      title: "Navbar Clip CTA Label",
      type: "string",
      group: "navigation",
      initialValue: "Send 10s Clip",
    }),
    defineField({
      name: "heroAppealCtaLabel",
      title: "Hero Appeal CTA Label",
      type: "string",
      group: "navigation",
      initialValue: "Send Appeal to the HPC",
    }),
    defineField({
      name: "heroClipCtaLabel",
      title: "Hero Clip CTA Label",
      type: "string",
      group: "navigation",
      initialValue: "Send 10s Geotagged Clip",
    }),
    defineField({
      name: "heroVoicesCtaLabel",
      title: "Hero Voices Secondary CTA Label",
      type: "string",
      group: "navigation",
      initialValue: "Watch Citizen Voices",
    }),

    // ------------------------------------------------------------------------
    // Group 3: Coalition
    // ------------------------------------------------------------------------
    defineField({
      name: "coalitionEyebrow",
      title: "Coalition Section Eyebrow",
      type: "string",
      group: "coalition",
      initialValue: "01 / COALITION",
    }),
    defineField({
      name: "coalitionHeading",
      title: "Coalition Section Heading",
      type: "string",
      group: "coalition",
      initialValue: "Associated NGOs & Organisations",
    }),

    // ------------------------------------------------------------------------
    // Group 4: Appeals & Email
    // ------------------------------------------------------------------------
    defineField({
      name: "appealsEyebrow",
      title: "Appeals Section Eyebrow",
      type: "string",
      group: "appeals",
      initialValue: "02 / CITIZEN'S APPEAL TO THE HPC",
    }),
    defineField({
      name: "appealsHeading",
      title: "Appeals Section Heading",
      type: "string",
      group: "appeals",
      initialValue: "Citizen's Appeal to the HPC",
    }),
    defineField({
      name: "appealsSubheading",
      title: "Appeals Section Subheading",
      type: "text",
      rows: 2,
      group: "appeals",
      initialValue:
        "Send your email to the High-Powered Committee and keep us in CC so your appeal joins the public record.",
    }),
    defineField({
      name: "hpcToEmail",
      title: "HPC To Email",
      type: "string",
      group: "appeals",
      initialValue: "mshpcaravalli@gmail.com",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "hpcCcEmail",
      title: "HPC CC Email (Save Aravalli)",
      type: "string",
      group: "appeals",
      initialValue: "appeals@savearavalli.org",
      validation: (Rule) => Rule.required().email(),
    }),
    defineField({
      name: "hpcAppealSubject",
      title: "HPC Appeal Subject",
      type: "string",
      group: "appeals",
      initialValue:
        "Citizen Representation: Reject the 100-Metre Cutoff & Protect the Entire Aravalli Range",
    }),
    defineField({
      name: "hpcAppealDraftBody",
      title: "HPC Appeal Draft Body",
      type: "text",
      rows: 10,
      group: "appeals",
    }),
    defineField({
      name: "hpcConsentNote",
      title: "HPC Consent Note",
      type: "text",
      rows: 2,
      group: "appeals",
      initialValue:
        "By keeping appeals@savearavalli.org in CC, you consent to a redacted snapshot of your appeal (personal email & phone removed) being published below.",
    }),
    defineField({
      name: "appealsSnapshotsHeading",
      title: "Appeal Snapshots Heading",
      type: "string",
      group: "appeals",
      initialValue: "Published Appeal Snapshots",
    }),
    defineField({
      name: "appealsSnapshotsSubheading",
      title: "Appeal Snapshots Subheading",
      type: "string",
      group: "appeals",
      initialValue: "Select any letter to inspect & zoom.",
    }),

    // ------------------------------------------------------------------------
    // Group 5: Citizen Voices
    // ------------------------------------------------------------------------
    defineField({
      name: "voicesEyebrow",
      title: "Voices Section Eyebrow",
      type: "string",
      group: "voices",
      initialValue: "03 / CITIZEN VOICES",
    }),
    defineField({
      name: "voicesHeading",
      title: "Voices Section Heading",
      type: "string",
      group: "voices",
      initialValue: "Geotagged Public Voices",
    }),
    defineField({
      name: "voicesSubheading",
      title: "Voices Section Subheading",
      type: "text",
      rows: 2,
      group: "voices",
      initialValue:
        "Select any vertical clip to open the player. Real citizen dispatches from across the Aravalli Biosphere Reserve.",
    }),

    // ------------------------------------------------------------------------
    // Group 6: Participate & Apps
    // ------------------------------------------------------------------------
    defineField({
      name: "participateEyebrow",
      title: "Participate Section Eyebrow",
      type: "string",
      group: "participate",
      initialValue: "04 / PARTICIPATE",
    }),
    defineField({
      name: "participateHeading",
      title: "Participate Section Heading",
      type: "string",
      group: "participate",
      initialValue: "Add Your 10-Second Geotagged Voice",
    }),
    defineField({
      name: "participateSubheading",
      title: "Participate Section Subheading",
      type: "text",
      rows: 2,
      group: "participate",
      initialValue:
        "Three steps from phone to public record. We urge you to send your submissions through whatsapp just with a single click.",
    }),
    defineField({
      name: "gpsLockNotice",
      title: "GPS Lock Notice",
      type: "text",
      rows: 2,
      group: "participate",
      initialValue:
        "Allow Location/GPS access when prompted and wait 3 seconds for your city and coordinates to appear on screen before pressing Record.",
    }),
    defineField({
      name: "whatsappNumber",
      title: "WhatsApp Number (Digits only, with country code)",
      type: "string",
      group: "participate",
      initialValue: "",
    }),
    defineField({
      name: "whatsappTemplate",
      title: "WhatsApp Template Message",
      type: "text",
      rows: 3,
      group: "participate",
      initialValue:
        "Hi, sharing my geotagged 10-second Protect the Aravallis video. Name: ___, City: ___",
    }),
    defineField({
      name: "androidPrimaryApp",
      title: "Android Primary App",
      type: "object",
      group: "participate",
      initialValue: {
        name: "GPS Map Video Camera",
        url: "https://play.google.com/store/apps/details?id=com.gpsmapcamera.gpsmapvideocamera",
      },
      fields: [
        defineField({ name: "name", title: "App Name", type: "string" }),
        defineField({ name: "url", title: "Store URL", type: "url" }),
      ],
    }),
    defineField({
      name: "androidBackupApp",
      title: "Android Backup App",
      type: "object",
      group: "participate",
      initialValue: {
        name: "Timestamp Camera",
        url: "https://play.google.com/store/apps/details?id=com.jeyluta.timestampcamerafree",
      },
      fields: [
        defineField({ name: "name", title: "App Name", type: "string" }),
        defineField({ name: "url", title: "Store URL", type: "url" }),
      ],
    }),
    defineField({
      name: "iosPrimaryApp",
      title: "iOS Primary App",
      type: "object",
      group: "participate",
      initialValue: {
        name: "GPS Map Video Camera: Geotag",
        url: "https://apps.apple.com/in/app/gps-map-video-camera-geotag/id1625067048",
      },
      fields: [
        defineField({ name: "name", title: "App Name", type: "string" }),
        defineField({ name: "url", title: "Store URL", type: "url" }),
      ],
    }),
    defineField({
      name: "iosBackupApp",
      title: "iOS Backup App",
      type: "object",
      group: "participate",
      initialValue: {
        name: "Timestamp Camera Basic",
        url: "https://apps.apple.com/in/app/timestamp-camera-basic/id840110184",
      },
      fields: [
        defineField({ name: "name", title: "App Name", type: "string" }),
        defineField({ name: "url", title: "Store URL", type: "url" }),
      ],
    }),

    // ------------------------------------------------------------------------
    // Group 7: Footer & Social
    // ------------------------------------------------------------------------
    defineField({
      name: "footerEyebrow",
      title: "Footer Section Eyebrow",
      type: "string",
      group: "footer",
      initialValue: "05 / CONTACTS & CHANNELS",
    }),
    defineField({
      name: "aboutText",
      title: "About Us Text",
      type: "text",
      rows: 4,
      group: "footer",
      initialValue:
        "Protect the Aravallis is an independent citizen documentation archive created ahead of the Supreme Court High-Powered Committee report. We archive formal citizen appeals to the HPC and publish geotagged 10-second recordings from residents across Gujarat, Rajasthan, Haryana, and Delhi to register public support for protecting the Aravalli Biosphere Reserve.",
    }),
    defineField({
      name: "aboutTextHi",
      title: "About Us Text (Hindi)",
      type: "text",
      rows: 4,
      group: "footer",
      description: "Optional Hindi About Us copy. Falls back to English if empty.",
    }),
    defineField({
      name: "appealsDeskEmail",
      title: "Appeals Desk Email",
      type: "string",
      group: "footer",
      initialValue: "appeals@savearavalli.org",
    }),
    defineField({
      name: "whatsappDisplayLabel",
      title: "WhatsApp Display Label",
      type: "string",
      group: "footer",
      initialValue: "+91 98XXX XXXXX",
    }),
    defineField({
      name: "instagramHandle",
      title: "Instagram Handle",
      type: "string",
      group: "footer",
      initialValue: "@savearavalli",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
      group: "footer",
    }),
    defineField({
      name: "xHandle",
      title: "X (Twitter) Handle",
      type: "string",
      group: "footer",
      initialValue: "@savearavalli",
    }),
    defineField({
      name: "xUrl",
      title: "X (Twitter) URL",
      type: "url",
      group: "footer",
    }),
  ],
});
