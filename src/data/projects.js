/** Showcase videos in /public/images — aligned with CV project names */
export const showcaseVideos = [
  {
    file: 'converter.mp4',
    title: 'Food Ordering System',
    tag: 'HTML · CSS · PHP · MongoDB',
    blurb: 'April 2025. Tools: VS code',
  },
  {
    file: 'adventure.mp4',
    title: 'Travel Agency Tour Booking System',
    tag: 'HTML · CSS · JS · PHP · MySQL',
    blurb: 'MYSL Travels, Jan 2025. Tools: VS code',
  },
  {
    file: 'productinfo.mp4',
    title: 'Book shop management System',
    tag: 'JAVA · Java Swing · MySQL',
    blurb: 'Sep 2024. Tools: VS code',
  },
  {
    file: 'intern.mp4',
    title: 'Enterprise App Development',
    tag: 'Java · MySQL',
    blurb: 'Hotel Management System, June 2024. Tools: Apache NetBeans, Xampp',
  },
]

export const cvFile = 'amaa_cv.pdf'

export function cvHref() {
  return `/pdf/${encodeURIComponent(cvFile)}`
}
