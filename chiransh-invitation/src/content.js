// All text, dates, events, venues, and image paths live here.
// Edit these values to customize the entire invitation without touching layout code.

const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;

export const invite = {
  groom: "Chiransh",
  bride: "Vanshika",
  monogram: "C&V",

  // Opening scroll cover (00:00–00:01)
  invocation: "|| श्री गणेशाय नमः ||",
  scrollDate: "Saturday, 30 January 2027",

  // Sacred invocation & formal family invitation (00:04–00:06)
  shlokaLine1: "वक्रतुण्ड महाकाय सूर्यकोटि समप्रभ ।",
  shlokaLine2: "निर्विघ्नं कुरु मे देव सर्वकार्येषु सर्वदा ॥",
  groomParentsLead: "Mrs. & Mr. Mehra",
  inviteIntro:
    "cordially invite you to grace the auspicious wedding celebrations of their beloved son",
  groomFull: "Chiransh Mehra",
  groomLine: "S/o Shri Devender Singh & Smt. Surjeet Kaur",
  brideFull: "Vanshika Chugh",
  brideLine: "D/o Lt. Shri Narender Chugh & Smt Renu Chugh",

  // Elders' blessings section (00:10–00:11)
  eldersEyebrow: "WITH THE BLESSINGS OF",
  eldersTitle: "the elders of both families",
  eldersNames: [
    "Late Sr. Bhola Singh & Late Sdn. Paramjeet Kaur",
    "Shri. [Maternal Grandfather] & Smt. [Maternal Grandmother]",
  ],

  // Countdown + "Good to know" (00:11–00:13)
  countdownEyebrow: "until we meet",
  countdownTitle: "Counting the days",
  countdownSubtitle: "To The Wedding",
  weddingDate: "2027-01-30T19:00:00+05:30",

  goodToKnowTitle: "Good to know",
  goodToKnow: {
    whenLabel: "When",
    whenValue: "27th – 30th Jan 2027",
    whenSub: "Wednesday to Saturday",
    whereLabel: "Where",
    whereValue: "Royal Heritage Palace Resort",
    whereSub: "Koregaon Park, Pune",
    mapUrl: "https://maps.google.com/?q=Koregaon+Park+Pune+Maharashtra",
    dressLabel: "Dress code",
    dressValue: "Indian Ethnic & Festive",
    dressSub: "Vibrant hues & royal silks",
  },

  // Carved wooden temple doors story reveal (00:13–00:17)
  storyEyebrow: "a journey of two hearts",
  storyTitle: "The Story of Chiransh & Vanshika",
  storyParagraphs: [
    "From quiet conversations that lingered long after sunset to endless laughter over shared cups of chai, our journey has been filled with warmth, wonder, and grace.",
    "With the blessings of our families and the joy of everyone we hold dear, we are ready to step into forever — hand in hand, hearts full, and grateful beyond words for your presence on this sacred day.",
  ],

  // 4 Full-Width Illustrated Event Posters (00:18–00:30)
  celebrationsEyebrow: "the auspicious celebrations",
  celebrationsTitle: "Wedding Celebrations",
  celebrationsSubtitle: "Four days of rituals, music, color, and heartfelt togetherness",
  events: [
    {
      name: "Sukhmani Sahib Path",
      date: "WEDNESDAY, 27 JANUARY 2027",
      time: "12:00 PM",
      venue: "13/171 Geeta Colony (Mehra Niwas)",
      attire: "Sky Blue & Light Pink",
      description:
        "Beginning our wedding festivities with sacred Gurbani, prayers of gratitude, and divine blessings followed by Langar.",
      image: asset("images/event-sukhmani.jpg"),
    },
    {
      name: "Engagement Ceremony (Sagan)",
      date: "THURSDAY, 28 JANUARY 2027",
      time: "7:00 PM Onwards",
      venue: "Krsna Cottage",
      attire: "Western",
      description:
        "An intimate and joyous evening of traditional Sagan rituals, ring exchange, blessings, and warm celebrations with both families.",
      image: asset("images/event-sagan.jpg"),
      mapUrl:
        "https://www.google.com/maps/place/krsna+cottage/data=!4m2!3m1!1s0x390cfb5ca966c4e1:0x7a2f5a21d296e0b1?sa=X&ved=1t:242&ictx=111",
    },
    {
      name: "Mehndi & DJ Night",
      date: "FRIDAY, 29 JANUARY 2027",
      time: "7:00 PM Onwards",
      venue: "13/171 Geeta Colony (Mehra Niwas)",
      attire: "Ethnic (Brass Pastel, Silver or Black)",
      description:
        "A vibrant evening filled with fragrant henna swirls, music, dancing, and joyful celebration with family and friends.",
      image: asset("images/event-sangeet.jpg"),
    },
    {
      name: "Wedding Day",
      date: "SATURDAY, 30 JANUARY 2027",
      time: "6:00 PM Onwards",
      venue: "Radha Palace, Unity One Mall, Karkardooma, Delhi - 92",
      attire: "Traditional Indian Ethnic",
      description:
        "Beneath the sacred floral mandap and echoing bells, witness the union of two souls surrounded by love and timeless blessings.",
      image: asset("images/mandap-stage.jpg"),
      mapUrl:
        "https://www.google.com/maps/place/radha+palace/data=!4m2!3m1!1s0x390cfb65f4209b5d:0xad87a86248d4b068?sa=X&ved=1t:242&ictx=111",
      timings: [
        { label: "Ghurchadi", time: "6:00 PM" },
        { label: "Barat Arrival", time: "8:00 PM" },
      ],
    },
  ],

  // Images
  images: {
    heroPanorama: asset("images/hero-panorama.jpg"),
    heroTempleCutout: asset("images/hero-temple-cutout.png"),
    ganesha: asset("images/ganesha.jpg"),
    peacockBridge: asset("images/peacock-bridge.jpg"),
  },

  // Horizontal Card Carousel Gallery — illustrated artworks only
  galleryEyebrow: "memories to keep",
  galleryTitle: "Our Gallery",
  gallery: [
    {
      src: asset("images/event-sukhmani.jpg"),
      caption: "Sukhmani Sahib Path",
    },
    {
      src: asset("images/event-sagan.jpg"),
      caption: "Engagement Ceremony (Sagan)",
    },
    {
      src: asset("images/event-mehndi.jpg"),
      caption: "Mehndi Joy & Marigolds",
    },
    {
      src: asset("images/event-sangeet.jpg"),
      caption: "DJ Night Under the Stars",
    },
    {
      src: asset("images/mandap-stage.jpg"),
      caption: "The Royal Mandap",
    },
    {
      src: asset("images/couple-walkway.jpg"),
      caption: "Walking Towards Forever",
    },
  ],

  // Hashtag & Thank You footer (00:38–00:40)
  hashtagLabel: "OUR WEDDING HASHTAG",
  hashtag: "#khushansh",
  thankYouEyebrow: "with love and gratitude",
  thankYouTitle: "Thank you",
  thankYouSubtitle: "We can't wait to celebrate this day with you",

  // Background music (exact track extracted from reference video)
  // Note: Ensure you have rights to use this track before publishing publicly.
  audio: asset("audio/invite.m4a"),
};
