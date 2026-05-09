export const appData = {
  assets: {
    heroImage: "assets/images/hero/hero-still.svg",
    logo: "assets/images/logos/globe-logo.svg",
    qr: "assets/images/qr/qr-placeholder.svg"
  },
  film: {
    title: "What Is It?",
    intro:
      "An upcoming Globe Pictures film blending mystery, memory and youth. Click through the sections to explore cast, process and production updates.",
    description:
      "Set in a small town, the story follows a group of friends who are pulled into a chain of unanswered events. The film is currently in development, with principal photography updates and behind-the-scenes material being released periodically."
  },
  actionButtons: [
    {
      label: "About",
      action: { type: "navigate", url: "about.html" }
    },
    {
      label: "Cast",
      action: { type: "navigate", url: "cast.html" }
    },
    {
      label: "BTS",
      action: { type: "navigate", url: "bts.html" }
    },
    {
      label: "Support",
      action: { type: "navigate", url: "support.html" }
    },
    {
      label: "Watch Reel",
      action: {
        type: "external",
        url: "https://www.youtube.com/results?search_query=globe+pictures+film"
      }
    }
  ],
  posters: [
    {
      title: "First Look Poster",
      image: "assets/images/posters/poster-1.svg",
      link: "https://www.instagram.com"
    },
    {
      title: "City Wall Poster",
      image: "assets/images/posters/poster-2.svg",
      link: "https://www.facebook.com"
    },
    {
      title: "Title Motion Card",
      image: "assets/images/posters/poster-3.svg",
      link: "https://www.youtube.com"
    }
  ],
  about: [
    {
      name: "Anjan Ghosh",
      role: "Director",
      image: "assets/images/cast/about-placeholder.svg",
      description:
        "Leads the film vision, visual grammar and screenplay development. Works closely with cast rehearsals and shot blocking.",
      link: "https://www.instagram.com"
    },
    {
      name: "Jishnu Sarkar",
      role: "Producer",
      image: "assets/images/cast/about-placeholder.svg",
      description:
        "Oversees production planning, schedules and distribution strategy while coordinating partner and venue logistics.",
      link: "https://www.linkedin.com"
    }
  ],
  cast: [
    {
      name: "Anjan Sharma",
      role: "Cast",
      image: "assets/images/cast/cast-placeholder.svg",
      description: "Plays a key friend character who drives the emotional transition in the first act."
    },
    {
      name: "Ankur Barik",
      role: "Cast",
      image: "assets/images/cast/cast-placeholder.svg",
      description: "Performs one of the most intense roles and appears across multiple turning-point scenes."
    },
    {
      name: "Parambrata Porel",
      role: "Cast",
      image: "assets/images/cast/cast-placeholder.svg",
      description: "Brings a layered and reflective tone to the ensemble through grounded, character-focused scenes."
    },
    {
      name: "Angan Ghosh",
      role: "Cast",
      image: "assets/images/cast/cast-placeholder.svg",
      description: "Plays a dynamic role tied closely to the mystery arc and narrative reveal moments."
    },
    {
      name: "Sayantan Banerjee",
      role: "Cast",
      image: "assets/images/cast/cast-placeholder.svg",
      description: "Contributes to key dramatic transitions and tonal shifts in the middle section of the film."
    },
    {
      name: "Souvik Pramanik",
      role: "Cast",
      image: "assets/images/cast/cast-placeholder.svg",
      description: "Appears in multiple ensemble scenes and supports the film's central interpersonal conflict."
    }
  ],
  bts: [
    {
      name: "1st Draft Screenplay",
      role: "Writing Stage",
      image: "assets/images/bts/bts-placeholder.svg",
      description: "Early writing pages and structural notes from the first complete screenplay pass."
    },
    {
      name: "1st Draft Storyboard",
      role: "Visual Planning",
      image: "assets/images/bts/bts-placeholder.svg",
      description: "Initial visual framing and shot order sketches used during pre-production blocking."
    },
    {
      name: "Story Reciting",
      role: "Narrative Workshop",
      image: "assets/images/bts/bts-placeholder.svg",
      description: "Team-led story recitation and scene reading sessions for rhythm and dialogue revisions."
    },
    {
      name: "Camera Test Session",
      role: "Lens Tests",
      image: "assets/images/bts/bts-placeholder.svg",
      description: "Lighting and movement tests to lock contrast style, shot depth and motion behavior."
    }
  ],
  support: {
    text: "If you'd like to support independent filmmaking, scan the QR or use the contribution link.",
    link: "https://buymeacoffee.com"
  },
  footer: {
    columns: [
      {
        title: "Navigate",
        links: [
          { label: "Home", url: "index.html" },
          { label: "About", url: "about.html" },
          { label: "Cast", url: "cast.html" },
          { label: "BTS", url: "bts.html" },
          { label: "Support", url: "support.html" }
        ]
      },
      {
        title: "Connect",
        links: [
          { label: "Email", url: "mailto:contact@globepictures.example" },
          { label: "WhatsApp", url: "https://wa.me/919999999999" },
          { label: "Schedule Call", url: "https://cal.com" }
        ]
      },
      {
        title: "Social",
        links: [
          { label: "Instagram", url: "https://www.instagram.com" },
          { label: "YouTube", url: "https://www.youtube.com" },
          { label: "Facebook", url: "https://www.facebook.com" }
        ]
      }
    ],
    note: "© Globe Pictures · All rights reserved · Built for Netlify"
  }
};
