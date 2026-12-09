export const pages: Record<
  string,
  {
    eyebrow: string;
    title: string;
    intro: string;
    sections: { title: string; body: string }[];
  }
> = {
  about: {
    eyebrow: 'Our purpose',
    title: 'About Uyah-Uku',
    intro:
      "Initiated by independent builder Metha E Madethen, Uyah-Uku is a digital cultural heritage and ocean literacy platform documenting the living practices, coastal ecology, and resilience of Bali's traditional solar sea-salt communities.",
    sections: [
      {
        title: 'Mission',
        body: 'To preserve artisanal coastal knowledge and amplify the lived realities of small-scale Balinese salt makers whose craft depends directly on healthy marine ecosystems.',
      },
      {
        title: 'Ocean health is salt purity',
        body: 'Unlike chemically refined industrial salt, traditional solar-evaporated sea salt is a direct reflection of coastal water quality. Protecting pure sea-salt traditions means protecting nearshore waters from runoff, waste, and microplastics.',
      },
      {
        title: 'Beyond mass commodity',
        body: 'Through the real-world field case of Uyah-Uku—an independent Balinese natural sea-salt producer—this platform examines how small-batch artisans navigate industrial standardization, certification overhead, and rising transport costs.',
      },
      {
        title: 'Community-governed technology',
        body: 'Digital archives, coastal mapping, and bilingual documentation are designed to keep knowledge holders in control of how their heritage is recorded, translated, and shared across generations.',
      },
    ],
  },
  'salt-makers': {
    eyebrow: 'People behind the practice',
    title: 'Meet the Salt Makers',
    intro: 'Behind every crystal of unrefined Balinese sea salt are coastal artisans balancing ancestral environmental knowledge with modern economic pressures.',
    sections: [
      {
        title: 'The Uyah-Uku field case',
        body: 'Inspired by an independent Balinese salt-making partner committed to 100% pure, additive-free solar sea salt (Naturprodukt) valued by holistic health practitioners, Uyah-Uku documents both the craft and the structural hurdles that force small producers into temporary hiatus.',
      },
      {
        title: 'Guardians of coastal micro-climates',
        body: 'Traditional makers read wind shifts, tidal cycles, and solar intensity without industrial instruments—skills passed down within coastal families and village collectives.',
      },
      {
        title: 'Ethical consent & attribution',
        body: 'In accordance with community data stewardship, personal portraits, voice recordings, and exact family plot coordinates are published only after informed, purpose-specific consent from each practitioner.',
      },
    ],
  },
  'salt-atlas': {
    eyebrow: 'Place-based knowledge',
    title: 'Salt Atlas of Bali',
    intro: "Bali's coastline hosts distinct traditional salt-making micro-environments, where volcanic sand, seawater salinity, and seasonal winds shape crystal texture and mineral character.",
    sections: [
      {
        title: 'Amed (East Bali)',
        body: 'Known for hollowed coconut-trunk evaporation troughs (palungan) fed by brine filtered through dark volcanic beach sand—producing delicate, mineral-rich pyramid crystals under intense eastern sunlight.',
      },
      {
        title: 'Kusamba (Southeast Bali)',
        body: "One of Bali's oldest coastal salt-making stretches, where black volcanic shore sand acts as a natural solar collector and brine filter, connecting daily harvest rhythms directly to Indian Ocean swells.",
      },
      {
        title: 'Tejakula (North Bali)',
        body: 'Situated along the calmer Bali Sea coast, where traditional wooden channels and coastal wind patterns yield coarse, clean solar crystals prized for culinary and therapeutic use.',
      },
    ],
  },
  stories: {
    eyebrow: 'Documentary storytelling',
    title: 'Stories from the Coast',
    intro: 'Field essays exploring the intersection of marine ecology, artisanal labor, and the survival of natural food heritage in Indonesia.',
    sections: [
      {
        title: 'A Day in the Salt Fields',
        body: 'From hauling seawater at dawn to raking volcanic sand beds and harvesting crystals at peak afternoon heat, a single batch of artisanal salt demands days of physical precision.',
      },
      {
        title: 'Pure Naturprodukt vs. Industrial Standardization',
        body: 'How one-size-fits-all fortification rules, flat certification expenses, and fuel-driven shipping costs squeeze independent makers of pure, unrefined sea salt out of domestic markets.',
      },
      {
        title: 'The Sea, The Sun, and The Salt',
        body: 'Why unrefined solar salt acts as an ecological barometer—requiring unpolluted coastal currents, predictable dry monsoons, and intact shoreline ecosystems.',
      },
      {
        title: 'Survival Without Erasure',
        body: 'Examining practical pathways—from therapeutic wellness niches to cultural heritage recognition—so traditional coastal artisans can sustain their livelihoods without abandoning purity.',
      },
    ],
  },
  knowledge: {
    eyebrow: 'Community knowledge archive',
    title: 'Living Knowledge Archive',
    intro: 'A structured repository preserving Balinese sea-salt terminology, filtration methods, seasonal calendars, and ecological indicators.',
    sections: [
      {
        title: 'Brine filtration & solar crystallization',
        body: 'Step-by-step documentation of how seawater is concentrated through sun-dried coastal sand, leached into high-salinity brine (air tua), and crystallized naturally in timber troughs.',
      },
      {
        title: 'Local terminology & oral glossary',
        body: 'Preserving indigenous Balinese terms for tools, sand beds, weather signs, and crystal grades alongside English and German contextual notes.',
      },
      {
        title: 'Tiered knowledge governance',
        body: 'Records are categorized into public educational entries, community-reviewed cultural documentation, and restricted practitioner notes to prevent commercial misappropriation.',
      },
    ],
  },
  'ocean-journal': {
    eyebrow: 'Community observations',
    title: 'Ocean & Climate Journal',
    intro: 'Field logs connecting grassroots coastal observations with broader conversations on marine conservation and climate variability.',
    sections: [
      {
        title: 'Seasonal monsoon shifts',
        body: 'Unpredictable out-of-season rainfall directly disrupts solar evaporation cycles, turning weeks of brine preparation into lost harvests for open-air coastal producers.',
      },
      {
        title: 'Shoreline water quality & plastic runoff',
        body: 'Because artisanal salt concentrates everything present in nearshore seawater, coastal waste management and marine protection are inseparable from food safety.',
      },
      {
        title: 'Bridging lived observation and marine research',
        body: 'Documenting date-stamped field notes from coastal practitioners to foster dialogue with oceanographers, environmental humanities scholars, and sustainability advocates.',
      },
    ],
  },
  voices: {
    eyebrow: 'Listen and learn',
    title: 'Voices of Salt',
    intro: "An audio-visual space dedicated to first-person narratives, field soundscapes, and cross-cultural dialogue from Indonesia's coast.",
    sections: [
      {
        title: 'Soundscapes of the shore',
        body: 'Capturing the acoustic environment of traditional salt-making—ocean surf, wooden rakes on volcanic sand, and conversations at the drying beds.',
      },
      {
        title: 'Practitioner perspectives',
        body: 'First-hand reflections on pride in pure craftsmanship, the frustration of bureaucratic barriers, and hopes for younger coastal generations.',
      },
      {
        title: 'Multilingual accessibility',
        body: 'Preserving original Bahasa Indonesia and Balinese expressions with reviewed English and German subtitles for international cultural exchange.',
      },
    ],
  },
  'preservation-lab': {
    eyebrow: 'Technology in service of culture',
    title: 'Digital Preservation Lab',
    intro: 'Applying lightweight, open web architecture to safeguard intangible maritime heritage and connect grassroots producers with global allies.',
    sections: [
      {
        title: 'Offline-resilient field documentation',
        body: 'Built with Next.js, TypeScript, and modular data schemas so coastal heritage records remain fast, accessible on low-bandwidth mobile devices, and easy to export.',
      },
      {
        title: 'Responsible AI & bilingual workflows',
        body: 'Using structured digital tools to assist with transcription, Indonesian-English-German glossary alignment, and metadata indexing under human editorial oversight.',
      },
      {
        title: 'Open, durable digital commons',
        body: 'Avoiding proprietary lock-in so cultural documentation stays portable, transparent, and usable by community educators and researchers alike.',
      },
    ],
  },
  'future-generations': {
    eyebrow: 'Learning across generations',
    title: 'Future Generations',
    intro: 'Making coastal heritage tangible for students, young technologists, and emerging stewards of the ocean.',
    sections: [
      {
        title: 'Ocean literacy through everyday salt',
        body: 'Using a familiar kitchen staple to teach young learners how marine ecosystems, solar energy, geology, and local economies interlock.',
      },
      {
        title: 'Youth & digital storytelling',
        body: "Encouraging coastal youth to pair smartphone documentation and web tools with elders' environmental knowledge.",
      },
      {
        title: 'Cross-cultural exchange',
        body: 'Connecting Indonesian coastal stories with international cultural and environmental fellowships to inspire new models of heritage stewardship.',
      },
    ],
  },
  support: {
    eyebrow: 'Work with the community',
    title: 'Support the Community',
    intro: 'Uyah-Uku welcomes interdisciplinary dialogue with cultural institutions, ocean researchers, and fair-value advocates.',
    sections: [
      {
        title: 'Cultural & ocean residency exchange',
        body: 'Developing comparative frameworks on coastal intangible heritage, small-scale marine livelihoods, and sustainable food systems between Indonesia and Europe.',
      },
      {
        title: 'Fair-value & non-industrial pathways',
        body: 'Exploring alternative recognition models—such as geographical indication, wellness/therapeutic positioning, and direct cultural patronage—for pure artisanal sea salt.',
      },
      {
        title: 'Open research & documentation',
        body: 'Collaborating with universities, NGOs, and archivists committed to ethical, community-first coastal documentation.',
      },
    ],
  },
  contact: {
    eyebrow: 'Start a conversation',
    title: 'Contact Uyah-Uku',
    intro: 'For residency committees, marine researchers, cultural practitioners, and international collaborators interested in coastal heritage and ocean sustainability.',
    sections: [
      {
        title: 'Project creator & coordinator',
        body: 'Metha E Madethen — Independent Digital Builder & Micro-Entrepreneur (Jakarta / Bali Coastal Initiative, Indonesia).',
      },
      {
        title: 'Residency & academic enquiries',
        body: 'Available for cultural exchange, digital heritage archiving workshops, and interdisciplinary dialogues on coastal resilience and ocean literacy.',
      },
      {
        title: 'Source code & live archive',
        body: 'Explore the open repository at github.com/kingkongXbootcamp/uyah-uku-platform to inspect the platform architecture and documentation roadmap.',
      },
    ],
  },
};
