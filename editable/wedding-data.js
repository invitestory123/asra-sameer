/**
 * wedding-data.js — Customer-facing editable data layer for asra-sameer
 * Edit this file to update couple names, bios, wedding dates, times, events, venue details, music, and images.
 */

window.WEDDING_DATA = {
  couple: {
    groom: {
      name: "Sameer",
      fullName: "Sameer Khan",
      line: "Groom",
      note: "Stepping into a new chapter of love, gratitude, and lifelong companionship.",
      photo: "./editable/assets/groom.png",
    },
    bride: {
      name: "Asra",
      fullName: "Asra Gul",
      line: "Bride",
      note: "Walking into a lifetime of grace, warmth, and shared prayers.",
      photo: "./editable/assets/bride.png",
    },
  },

  wedding: {
    dateISO: "2026-12-27T00:00:00+05:30",
    endISO: "2026-12-27T23:59:00+05:30",
    dateLabel: "24 – 27 December 2026",
    dateShort: "24 – 27 · 12 · 2026",
    timeLabel: "Nikah · 27 December",
    muhurthamLabel: "Nikah Ceremony",
    footerDateLocation: "27 · 12 · 2026 · Banswara, Rajasthan",
  },

  venue: {
    name: "Indira Colony, Banswara",
    address: "Indira Colony, Banswara, Bhawanpura, Rajasthan",
    locationShort: "Dungarpur, Rajasthan",
    mapsUrl: "https://maps.app.goo.gl/ZePtbzXpX1Z15ZJZA?g_st=ic",
  },

  events: [
    {
      id: "mehfil-e-milad",
      day: "24",
      monthYear: "December 2026",
      dateLabel: "Thursday, 24 December 2026",
      title: "Mehfil-e-Milad",
      time: "After Isha, 9:00 PM",
      venue: "View Location on Google Maps",
      mapsUrl: "https://maps.app.goo.gl/DYVQy2wGiDKRm4Hj7?g_st=ic",
      startISO: "2026-12-24T21:00:00+05:30",
      endISO: "2026-12-24T23:00:00+05:30",
    },
    {
      id: "dawat-e-aam",
      day: "26",
      monthYear: "December 2026",
      dateLabel: "Saturday, 26 December 2026",
      title: "Dawat-e-Aam",
      time: "12:00 PM",
      venue: "View Location on Google Maps",
      mapsUrl: "https://maps.app.goo.gl/DYVQy2wGiDKRm4Hj7?g_st=ic",
      startISO: "2026-12-26T12:00:00+05:30",
      endISO: "2026-12-26T15:00:00+05:30",
    },
    {
      id: "nikah",
      day: "27",
      monthYear: "December 2026",
      dateLabel: "Sunday, 27 December 2026",
      title: "Nikah",
      time: "",
      venue: "Indira Colony, Banswara, Bhawanpura, Rajasthan",
      mapsUrl: "https://maps.app.goo.gl/ZePtbzXpX1Z15ZJZA?g_st=ic",
      startISO: "2026-12-27T11:00:00+05:30",
      endISO: "2026-12-27T15:00:00+05:30",
    },
  ],

  music: {
    youtubeId: "ktvJRZh-vZs",
    youtubeUrl: "https://youtu.be/ktvJRZh-vZs?si=jLlBVCoC2GjvjPF1",
    title: "Rabab & Guitar Fusion",
  },

  images: {
    coupleHero: "./editable/assets/couple-hero.png",
    mapPreview: "./editable/assets/map-preview.jpg",
  },
};
