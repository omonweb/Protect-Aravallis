export const siteSettingsQuery = `*[_type == "siteSettings"][0]{
  campaignTitle,
  eyebrow,
  heroHeadline,
  heroHeadlineHi,
  heroSubheadline,
  heroSubheadlineHi,
  "heroImageUrl": heroImage.asset->url,
  "heroBackgroundImageUrl": heroBackgroundImage.asset->url,
  elevationHeading,
  elevationCoords,
  elevationNote,
  facts,
  reportDeadlineNote,
  navbarAppealCtaLabel,
  navbarClipCtaLabel,
  heroAppealCtaLabel,
  heroClipCtaLabel,
  heroVoicesCtaLabel,
  coalitionEyebrow,
  coalitionHeading,
  appealsEyebrow,
  appealsHeading,
  appealsSubheading,
  appealsSnapshotsHeading,
  appealsSnapshotsSubheading,
  hpcToEmail,
  hpcCcEmail,
  hpcAppealSubject,
  hpcAppealDraftBody,
  hpcConsentNote,
  voicesEyebrow,
  voicesHeading,
  voicesSubheading,
  participateEyebrow,
  participateHeading,
  participateSubheading,
  gpsLockNotice,
  whatsappNumber,
  whatsappTemplate,
  androidPrimaryApp,
  androidBackupApp,
  iosPrimaryApp,
  iosBackupApp,
  footerEyebrow,
  aboutText,
  aboutTextHi,
  appealsDeskEmail,
  whatsappDisplayLabel,
  instagramHandle,
  instagramUrl,
  xHandle,
  xUrl
}`;

export const partnerNgosQuery = `*[_type == "partnerNgo"] | order(order asc, name asc){
  name,
  url,
  order
}`;

export const regionsQuery = `*[_type == "region"] | order(order asc, name asc){
  "id": _id,
  name,
  "slug": slug.current,
  group,
  order
}`;

export const citizenAppealsQuery = `*[_type == "citizenAppeal" && (defined(snapshotImage.asset->url) || defined(image.asset->url) || defined(snapshotImageUrl) || defined(imageUrl))] | order(coalesce(submittedAt, _createdAt) desc){
  "id": _id,
  refCode,
  senderName,
  city,
  dateLabel,
  subject,
  excerpt,
  isFeatured,
  publishedAt,
  "snapshotImageUrl": coalesce(snapshotImage.asset->url, image.asset->url, snapshotImageUrl, imageUrl)
}`;

export const citizenVideosQuery = `*[_type == "citizenVideo" && (defined(videoFile.asset->url) || defined(video.asset->url) || defined(videoUrl))] | order(coalesce(recordedAt, _createdAt) desc){
  "id": _id,
  contributorName,
  city,
  "regionSlug": region->slug.current,
  "regionName": region->name,
  coordinates,
  recordedAt,
  quote,
  duration,
  isFeatured,
  publishedAt,
  "videoUrl": coalesce(videoFile.asset->url, video.asset->url, videoUrl)
}`;

export const demoVideosQuery = `*[_type == "demoVideo" && (defined(videoFile.asset->url) || defined(video.asset->url) || defined(videoUrl))] | order(order asc){
  "id": _id,
  demoLabel,
  title,
  framingTip,
  posterTag,
  order,
  duration,
  "videoUrl": coalesce(videoFile.asset->url, video.asset->url, videoUrl)
}`;

export const samplePostersQuery = `*[_type == "samplePoster"] | order(order asc){
  "id": _id,
  title,
  refCode,
  "previewImageUrl": previewImage.asset->url,
  "pdfUrl": pdfFile.asset->url,
  order
}`;
