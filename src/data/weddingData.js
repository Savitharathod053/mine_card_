// ============================================================================
// EDITABLE WEDDING DETAILS
// Update any names, dates, venue details, story text, or event schedules here.
// ============================================================================

export const WEDDING_DATA = {
  groom: {
    name: "Shivaram",
    title: "The Groom",
    subtitle: "Son of Loving Family",
  },
  bride: {
    name: "Kajal",
    fullName: "Kajal (Savitha)",
    nickname: "Savitha",
    title: "The Bride",
    subtitle: "Daughter of Loving Family",
  },
  weddingDate: {
    display: "11 December 2026",
    // ISO target date for the live countdown (local Indian Standard Time)
    isoTarget: "2026-12-11T11:25:00+05:30",
  },
  welcome: {
    eyebrow: "The Wedding Celebration of",
    buttonText: "Open Invitation",
    blessing: "|| Shri Ganeshaya Namah ||",
  },
  coupleIntro: {
    heading: "Two Hearts, One Beautiful Journey",
    description:
      "With the blessings of the Almighty and the warmth of our beloved elders, two souls destined by tradition and grace unite in a sacred bond of love, laughter, and lifelong companionship.",
  },
  palaceExperience: {
    heading: "Welcome to the Royal Palace",
    subheading: "Step through the sacred arches into a celebration of timeless heritage",
    chapters: [
      {
        title: "The Royal Courtyard",
        caption: "Adorned with marigold garlands, glowing brass lamps, and timeless Rajasthani arches.",
      },
      {
        title: "The Lotus Sanctuary",
        caption: "Where gentle petals drift upon serene waters beneath the blessings of royal peacocks.",
      },
      {
        title: "The Sacred Mandap",
        caption: "A grand haven of golden radiance awaiting two families becoming one.",
      },
    ],
  },
  story: {
    heading: "A Beautiful Beginning",
    paragraphs: [
      "Every great love story is written long before two paths cross — woven through family values, shared traditions, and quiet prayers for a joyful tomorrow.",
      "As Shivaram and Kajal (Savitha) prepare to take the seven sacred steps together, two families come together not merely for a ceremony, but to celebrate a lifelong bond of respect, warmth, and cherished memories.",
      "From ancestral blessings to the joyous rhythm of shehnai and dhol, we invite you to walk beside us as we begin this radiant new chapter.",
    ],
  },
  events: [
    {
      id: "haldi",
      name: "Haldi Ceremony",
      sanskritTag: "Sacred Turmeric Blessing",
      description:
        "A joyful evening bathed in golden turmeric, fragrant rosewater, and heartfelt blessings for a radiant new beginning.",
      date: "10 December 2026",
      time: "5:00 PM",
      venue: "Groom: Vikarabad, Pargi Mandal, Rangapur Tanda | Bride: Vikarabad, Doma Mandal, Bompally Tanda",
      locations: [
        { label: "Groom", address: "Vikarabad, Pargi Mandal, Rangapur Tanda" },
        { label: "Bride", address: "Vikarabad, Doma Mandal, Bompally Tanda" },
      ],
      accent: "#E09F1F",
    },
    {
      id: "wedding",
      name: "Wedding Ceremony",
      sanskritTag: "Shubh Vivah",
      description:
        "Beneath the royal mandap, amid sacred Vedic chants and showered petals, Shivaram & Kajal unite as one.",
      date: "11 December 2026",
      time: "11:25 AM",
      venue: "S Gardens, Pargi",
      accent: "#8C1D2E",
    },
  ],
  countdown: {
    heading: "The Countdown to Forever Begins",
    subheading: "Counting every heartbeat until 11 December 2026 at 11:25 AM",
  },
  venue: {
    heading: "Join Us for Our Special Day",
    name: "S Gardens",
    addressLines: ["Kodangal Road", "Pargi, Vikarabad", "Telangana, India"],
    mapsQuery: "S Gardens, Kodangal Road, Pargi, Vikarabad, Telangana, India",
    buttonText: "Get Directions",
  },
  finale: {
    heading: "Your Presence Will Make Our Celebration More Special",
    signOff: "With Love,",
    familiesLine: "The Families of",
    coupleLine: "Shivaram & Kajal",
  },
};
