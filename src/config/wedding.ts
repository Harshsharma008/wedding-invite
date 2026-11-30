import type { WeddingConfig } from "@/types/wedding";

/**
 * Central single source of truth for the entire royal wedding invitation.
 * Currently configured with curated editorial illustrations; replace image paths
 * with your own wedding photography whenever ready.
 */
export const weddingConfig: WeddingConfig = {
  couple: {
    groom: "Ishaan",
    bride: "Ananya",
    groomFullName: "Ishaan Sharma",
    brideFullName: "Ananya Verma",
    hashtag: "#IshaanWedsAnanya",
    description: "Two hearts, one timeless royal journey.",
  },

  families: {
    auspiciousInvocation: "॥ श्री गणेशाय नमः ॥",
    groomParents: "Smt. Meera & Shri Rajendra Sharma",
    brideParents: "Smt. Kavita & Shri Vikramaditya Verma",
    groomGrandparents: "With the blessings of Late Shri Devendra & Smt. Gayatri Sharma",
    brideGrandparents: "With the blessings of Shri Harishchandra & Smt. Sulochana Verma",
    invitationText: "Together with their families",
  },

  wedding: {
    date: "2027-02-14",
    displayDate: "14 February 2027",
    day: "Sunday",
    startTime: "07:00 PM",
    endTime: "11:30 PM",
    timezone: "Asia/Kolkata",
  },

  venue: {
    name: "The Royal Rambagh Palace",
    address: "Bhawani Singh Road, Rambagh, Jaipur, Rajasthan 302005, India",
    city: "Jaipur, Rajasthan",
    landmark: "Near Central Heritage Gardens, Jaipur",
    description:
      "Set amidst forty-seven acres of tranquil Mughal gardens, hand-carved sandstone colonnades, and candlelit marble courtyards, the palace welcomes you to celebrate our sacred union.",
    image: "/illustrations/varmala-illustration.svg",
    googleMapsUrl: "https://maps.google.com/?q=26.8982,75.8082",
    latitude: 26.8982,
    longitude: 75.8082,
  },

  functions: [
    {
      id: "mehendi",
      name: "Mehendi Ceremony",
      subtitle: "A sun-drenched celebration of colours & folk melodies",
      date: "2027-02-12",
      time: "03:30 PM",
      endTime: "07:00 PM",
      venue: "Chandra Bagh Courtyard",
      address: "The Royal Rambagh Palace, Jaipur, Rajasthan",
      mapsUrl: "https://maps.google.com/?q=26.8982,75.8082",
      description:
        "An afternoon woven with heirloom henna artistry, fragrant marigold canopies, Rajasthani folk singers, and emerald silk lounges overlooking the palace fountains.",
      dressCode: "Pastel Greens, Ivory & Festive Florals",
      image: "/illustrations/mehendi-illustration.svg",
      theme: "emerald",
    },
    {
      id: "sangeet",
      name: "Sangeet Night",
      subtitle: "An opulent evening of music, dance & starlight",
      date: "2027-02-13",
      time: "07:30 PM",
      endTime: "11:45 PM",
      venue: "Darbar-e-Khas Ballroom",
      address: "The Royal Rambagh Palace, Jaipur, Rajasthan",
      mapsUrl: "https://maps.google.com/?q=26.8982,75.8082",
      description:
        "Beneath crystal chandeliers and cascading golden lanterns, join both families for choreographed performances, soulful Sufi strings, and a royal banquet.",
      dressCode: "Royal Maroon, Antique Gold & Black Tie",
      image: "/images/sangeet-illustration.jpg",
      theme: "gold",
    },
    {
      id: "wedding",
      name: "The Royal Wedding",
      subtitle: "Baraat, Varmala & Sacred Pheras",
      date: "2027-02-14",
      time: "07:00 PM",
      endTime: "11:30 PM",
      venue: "Suraj Mahal Heritage Lawns",
      address: "The Royal Rambagh Palace, Jaipur, Rajasthan",
      mapsUrl: "https://maps.google.com/?q=26.8982,75.8082",
      description:
        "As twilight settles over the sandstone arches, witness the royal Baraat procession, the floral Varmala, and the sacred vows around the ceremonial fire.",
      dressCode: "Traditional Indian Couture — Ivory, Crimson & Gold",
      image: "/illustrations/wedding-illustration.svg",
      theme: "maroon",
    },
  ],

  story: [
    {
      id: "how-we-met",
      title: "How We Met",
      dateLabel: "Autumn 2022 · New Delhi",
      subtitle: "An unexpected conversation over monsoon rain & artisanal chai",
      description:
        "What began as a quiet afternoon at a heritage book salon in Lutyens' Delhi turned into four hours of effortless laughter, shared poetry, and the unmistakable feeling of coming home.",
      image: "/illustrations/story-1-illustration.svg",
    },
    {
      id: "our-journey",
      title: "Our Journey",
      dateLabel: "2023 – 2025 · Across Miles & Seasons",
      subtitle: "Building a life of warmth, curiosity, and quiet devotion",
      description:
        "Through sunlit Sunday mornings, late-night calls across time zones, and festive family gatherings, every ordinary day grew richer simply by walking through it side by side.",
      image: "/illustrations/story-2-illustration.svg",
    },
    {
      id: "the-proposal",
      title: "The Proposal",
      dateLabel: "December 2025 · Udaipur",
      subtitle: "Beneath floating diyas and the golden hush of twilight",
      description:
        "On a quiet marble terrace overlooking Lake Pichola, as hundreds of brass lamps flickered across the water, Ishaan asked Ananya to spend every lifetime together.",
      image: "/illustrations/story-3-illustration.svg",
    },
    {
      id: "forever-begins",
      title: "Forever Begins",
      dateLabel: "February 2027 · Jaipur",
      subtitle: "Two families uniting in grace, tradition, and joy",
      description:
        "Now we invite the people we love most to gather in the Pink City as we step into our next chapter surrounded by blessings, music, and timeless celebration.",
      image: "/illustrations/story-4-illustration.svg",
    },
  ],

  media: {
    heroImage: "/images/couple-illustration.jpg",
    // Add couple portrait paths here whenever real photos are available
    gallery: [],
    backgroundMusic: "/music/wedding.mp3",
  },

  /* RSVP / Contact form disabled for now — set enabled: true when ready */
  rsvp: {
    enabled: false,
    whatsappNumber: "919876543210",
    deadline: "2027-02-01",
    maxGuests: 6,
  },

  design: {
    theme: "royal",
    primaryColor: "#651D32",
    secondaryColor: "#D4AF70",
    backgroundColor: "#F8F2E9",
    textColor: "#33251F",
    accentColor: "#A67C52",
    fontHeading: "Cormorant Garamond",
    fontBody: "DM Sans",
    openingAnimation: true,
    musicEnabled: true,
  },

  seo: {
    slug: "ishaan-weds-ananya",
    ogImage: "/images/couple-illustration.jpg",
  },
};
