const mongoose = require('mongoose');
const dotenv = require('dotenv');
const bcrypt = require('bcryptjs');
const User = require('../models/User');
const News = require('../models/News');
const Contact = require('../models/Contact');
const connectDB = require('../config/db');

dotenv.config({ path: __dirname + '/../.env' });

const seedData = async () => {
  try {
    await connectDB();

    console.log('Clearing existing database collections...');
    await User.deleteMany({});
    await News.deleteMany({});
    await Contact.deleteMany({});

    console.log('Seeding initial authors and users...');
    const rawPassword = 'password123';

    const users = await User.create([
      {
        name: 'Sarah Jenkins',
        email: 'sarah@globalpulse.news',
        password: rawPassword,
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80',
        bio: 'Senior Technology & Science Correspondent. Former Silicon Valley investigative journalist.',
        role: 'admin',
        phone: '+1 (555) 234-5678',
      },
      {
        name: 'Marcus Vance',
        email: 'marcus@globalpulse.news',
        password: rawPassword,
        avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80',
        bio: 'Chief Political & Global Affairs Editor. Covering international diplomacy and macroeconomics.',
        role: 'user',
        phone: '+1 (555) 876-5432',
      },
      {
        name: 'Elena Rostova',
        email: 'elena@globalpulse.news',
        password: rawPassword,
        avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80',
        bio: 'Culture, Arts & Lifestyle Columnist. Author of two best-selling cultural essays.',
        role: 'user',
        phone: '+1 (555) 345-6789',
      },
    ]);

    console.log(`Created ${users.length} users/authors.`);

    const articles = [
      {
        title: 'Global Leaders Finalize Historic Clean Energy Accord in Geneva Summit',
        excerpt: 'More than 140 nations agree to concrete deadlines on fossil fuel transition while deploying multi-trillion green infrastructure funds.',
        content: `Diplomatic representatives and heads of state from more than 140 countries concluded a marathon weekend of negotiations in Geneva today, ratifying what analysts describe as the most binding international renewable energy pact in modern history.

The accord establishes rigid milestones for phase-down schedules, while introducing unprecedented cross-border clean technology transfer agreements. Emerging markets will receive an estimated $1.2 trillion in subsidized financing over the next decade to accelerate modern wind, solar, and grid-storage initiatives.

"This is not merely an aspirational declaration," noted Chief Climate Negotiator Dr. Helene Brandt during the closing press briefing. "It creates measurable economic incentives, binding emission audit trails, and concrete funding streams that protect vulnerable coastal communities while creating high-value industrial manufacturing jobs."

Global financial markets responded favorably, with green energy indices surging over 4.2% in early Asian and European trading following the announcement.`,
        category: 'Politics',
        image: 'https://images.unsplash.com/photo-1541872703-74c5e44368f9?auto=format&fit=crop&w=1200&q=80',
        tags: ['Clean Energy', 'Geneva', 'Politics', 'Global Accord'],
        author: users[1]._id,
        views: 4820,
        isFeatured: true,
        isBreaking: true,
        comments: [
          {
            user: users[0]._id,
            userName: users[0].name,
            userAvatar: users[0].avatar,
            comment: 'A monumental milestone for multilateral diplomacy and long-term climate governance.',
            createdAt: new Date(Date.now() - 3600000 * 5),
          },
        ],
      },
      {
        title: 'Quantum Advantage Breakthrough: New 10,000-Qubit Processor Solves Complex Biological Folding',
        excerpt: 'Researchers unveil a commercial-grade fault-tolerant quantum platform capable of accelerating molecular discovery in hours rather than decades.',
        content: `A consortium of international quantum computing laboratories and bio-pharmaceutical researchers has revealed a breakthrough 10,000-qubit processor demonstrating quantum advantage across practical biological simulation tasks.

The system completed the folding sequence and catalytic analysis for complex enzyme complexes in under 18 minutes—a computational problem that would have consumed more than 2,000 years on state-of-the-art supercomputer clusters.

"We have crossed the threshold from experimental novelty to foundational scientific instrument," said lead research architect Dr. Aaron Sterling. "The immediate application is targeted oncology therapy and rapid vaccine synthesis for emergent pathogens."

Major tech firms and institutional laboratories have already queued up access for the upcoming cloud-enabled computing clusters scheduled for public availability later this autumn.`,
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=1200&q=80',
        tags: ['Quantum Computing', 'AI', 'Biotech', 'Future Tech'],
        author: users[0]._id,
        views: 6140,
        isFeatured: true,
        isBreaking: true,
        comments: [
          {
            user: users[2]._id,
            userName: users[2].name,
            userAvatar: users[2].avatar,
            comment: 'Fascinating implications for medical engineering and human longevity!',
            createdAt: new Date(Date.now() - 3600000 * 3),
          },
        ],
      },
      {
        title: 'Global Markets Rally as Tech Innovation Fuels Record Productivity Surge',
        excerpt: 'Central banks ease monetary policy as automated industrial productivity drives lower consumer goods costs across major economies.',
        content: `Major international equity indices posted record gains this morning after consumer price indexes across North America, Europe, and East Asia indicated sustained stabilization without sacrificing employment metrics.

The unexpected momentum is widely attributed to rapid enterprise adoption of smart manufacturing workflows, predictive logistical networks, and streamlined supply chain software that drastically slashed distribution expenses.

"What we are seeing is genuine supply-side disinflation propelled by rapid digital efficiency," commented Chief Market Strategist Cynthia Morales. "Capital expenditures in equipment automation have begun yielding substantial margin improvements."

Institutional investors continue allocating heavily toward infrastructure technology providers, robotics manufacturers, and semiconductor designers.`,
        category: 'Business',
        image: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?auto=format&fit=crop&w=1200&q=80',
        tags: ['Economy', 'Stock Market', 'Business', 'Finance'],
        author: users[1]._id,
        views: 3890,
        isFeatured: true,
        isBreaking: false,
        comments: [],
      },
      {
        title: 'Championship Thriller: Extra-Time Strike Seals Historic Continental Cup Victory',
        excerpt: 'In a match that kept 80,000 fans breathless until the 119th minute, underdog challengers claim their first international championship trophy.',
        content: `Under the dazzling floodlights of the national arena, one of the most enthralling football matches of the modern era reached its crescendo in the 119th minute of extra time when a blistering 25-yard strike rattled the underside of the crossbar into the net.

The dramatic goal handed the underdog squad a fairytale 3-2 victory over the defending champions, sparking joyous street celebrations across the host capital.

"We believed when nobody outside our locker room gave us a chance," exclaimed the team captain through tears during the post-game coronation ceremony. "Every tackle, every sprint, every save was for the supporters who travelled through rain and thunder."

Tactical experts praised the squad\'s aggressive high-press transition in the closing quarter-hour, which capitalized on tired defending after grueling end-to-end play.`,
        category: 'Sports',
        image: 'https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=1200&q=80',
        tags: ['Football', 'Champions', 'Sports', 'Cup Final'],
        author: users[2]._id,
        views: 5210,
        isFeatured: true,
        isBreaking: true,
        comments: [],
      },
      {
        title: 'Next-Generation Webb Observatory Data Maps Potentially Habitable Exoplanet Atmosphere',
        excerpt: 'Spectroscopic analysis reveals clear signatures of water vapor, methane, and atmospheric carbon compounds on an Earth-sized world 48 light-years away.',
        content: `Astrophysicists analyzing data from the James Webb Space Observatory announced the definitive detection of atmospheric components conducive to complex chemistry on exoplanet K2-18b, situated in the habitable Goldilocks zone of its host star.

The spectroscopic transmission profiles gathered over three separate stellar transits confirmed abundant vapor signatures alongside hydrocarbon building blocks without excessive solar radiation sterilization.

"While we must exercise extreme scientific rigor before drawing conclusions regarding biological markers, this is the most pristine spectral reading of a temperate rocky exoplanet ever catalogued," stated mission director Dr. Carl Thorne.

Follow-up observational cycles are planned for the upcoming lunar window to measure diurnal atmospheric fluctuations.`,
        category: 'Science',
        image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=1200&q=80',
        tags: ['Astronomy', 'Space', 'NASA', 'Exoplanets'],
        author: users[0]._id,
        views: 3410,
        isFeatured: true,
        isBreaking: false,
        comments: [],
      },
      {
        title: 'Venice International Film Festival Honors Groundbreaking Independent Masterpiece',
        excerpt: 'A poetic cinematic study exploring modern human connection across three continents captures the coveted Golden Lion prize.',
        content: `The 83rd Venice International Film Festival came to a glittering conclusion on the Lido this evening as the jury awarded the prestigious Golden Lion to the intimate global drama "Echoes Across the Horizon."

Filmed across locations in Tokyo, Valparaiso, and Tangier with a non-professional ensemble cast, the production captivated critics with its seamless audio design, naturalistic lighting, and tender meditation on memory and displacement.

"Cinema remains the premier medium capable of bridging cultural divides with empathy and unfiltered honesty," remarked the festival director during the award presentation.

The movie is slated for selective theatrical distribution starting next month prior to its international streaming premiere.`,
        category: 'Entertainment',
        image: 'https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?auto=format&fit=crop&w=1200&q=80',
        tags: ['Cinema', 'Venice Film Festival', 'Culture', 'Arts'],
        author: users[2]._id,
        views: 2940,
        isFeatured: true,
        isBreaking: false,
        comments: [],
      },
      {
        title: 'New Clinical Trial Validates Reversal of Cellular Aging Markers in Landmark Study',
        excerpt: 'Targeted epigenetic cellular reprogramming demonstrates safe restoration of tissue vitality and metabolic resilience in peer-reviewed trials.',
        content: `A multi-center clinical study published today in the Journal of Cellular Medicine reports notable success in utilizing synthetic peptide cascades to rejuvenate mitochondrial efficiency in aging tissue.

Participants enrolled in the six-month randomized trial experienced significant decreases in inflammatory biomarkers, improved cognitive recall metrics, and measurable regeneration of vascular elasticity.

"What is truly remarkable is the absence of adverse cytotoxic side-effects," noted lead clinical investigator Dr. Rebecca Gomez. "We are now expanding into Phase 3 international trials targeting age-related neurodegenerative progression."

Preventative medicine specialists have heralded the findings as a fundamental paradigm shift from symptom containment toward root-cause cellular regeneration.`,
        category: 'Health',
        image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=1200&q=80',
        tags: ['Longevity', 'Medicine', 'Health', 'Biotechnology'],
        author: users[0]._id,
        views: 4120,
        isFeatured: false,
        isBreaking: false,
        comments: [],
      },
      {
        title: 'Smart Megacity Infrastructure: How AI-Driven Microgrids Are Slashing Urban Blackouts',
        excerpt: 'Decentralized municipal battery banks and algorithmic power routing save millions in operating costs while eliminating grid outages.',
        content: `Metropolitan cities from Seoul to Barcelona are radically overhauling their electrical distribution grids by embedding decentralized battery storage arrays and adaptive AI orchestration systems into public infrastructure.

During last month\'s unprecedented summer temperature spikes, municipal districts equipped with algorithmic microgrids experienced zero brownouts, rerouting surplus energy from solar-paneled high-rises to hospitals and transit hubs within milliseconds.

"We have decoupled energy reliability from sheer fossil generation capacity," said chief municipal engineer Park Min-Woo. "The intelligence is in the coordination."`,
        category: 'Technology',
        image: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=1200&q=80',
        tags: ['Smart Cities', 'Technology', 'AI', 'Renewables'],
        author: users[0]._id,
        views: 2150,
        isFeatured: false,
        isBreaking: false,
        comments: [],
      },
      {
        title: 'Deep Ocean Expedition Uncovers Hundreds of Undocumented Marine Species',
        excerpt: 'Submersible exploration of the Kermadec Trench reveals vibrant ecosystems thriving in complete darkness around thermal vents.',
        content: `A three-month oceanic mission utilizing autonomous robotic submersibles has returned with high-resolution imagery and DNA specimens of over 180 previously unclassified deep-sea species in the Southern Pacific.

From bioluminescent cephalopods to specialized chemotrophic crustaceans, the discoveries challenge conventional hypotheses regarding the limits of biological adaptation under crushing atmospheric pressures.

"Every dive revealed evolutionary marvels that had remained hidden since prehistoric eras," said marine biologist Dr. Alistair Finch.`,
        category: 'Science',
        image: 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
        tags: ['Ocean', 'Marine Biology', 'Science', 'Discovery'],
        author: users[1]._id,
        views: 1820,
        isFeatured: false,
        isBreaking: false,
        comments: [],
      },
      {
        title: 'Global High-Speed Rail Network Expands with Multi-Country Alpine Tunnel Route',
        excerpt: 'New eco-friendly bullet train link connects northern and southern European industrial hubs, cutting freight and travel times in half.',
        content: `Following seven years of precision engineering, the high-speed Trans-Alpine transit corridor inaugurated daily commercial passenger and zero-carbon freight service this morning.

Traveling at speeds up to 320 km/h, the service is projected to divert more than 3.5 million short-haul airline passenger trips and 400,000 diesel truck journeys annually, drastically reducing continental transit emissions.`,
        category: 'World',
        image: 'https://images.unsplash.com/photo-1474487548417-781cb71495f3?auto=format&fit=crop&w=1200&q=80',
        tags: ['Transport', 'Green Travel', 'World', 'Infrastructure'],
        author: users[1]._id,
        views: 2470,
        isFeatured: false,
        isBreaking: false,
        comments: [],
      },
      {
        title: 'Startup Revolution: Decentralized Creator Economy Passes $100 Billion Valuation',
        excerpt: 'Independent journalists, podcasters, and digital educators outpace legacy media networks through direct reader micro-subscriptions.',
        content: `Direct-to-audience digital publication networks have officially surpassed $100 billion in cumulative market valuation, according to quarterly venture intelligence reports.

Empowered by transparent revenue-sharing algorithms and direct cryptographic payment gateways, independent content creators are retaining upwards of 92% of gross subscription revenue compared to traditional print syndication models.`,
        category: 'Business',
        image: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1200&q=80',
        tags: ['Creators', 'Business', 'Media', 'Startups'],
        author: users[2]._id,
        views: 3120,
        isFeatured: false,
        isBreaking: false,
        comments: [],
      },
      {
        title: 'The Modern Architecture Renaissance: Sustainable Bamboo and Timber Skyscrapers',
        excerpt: 'Urban planners embrace mass timber architecture to build carbon-negative high-rises that redefine city skylines.',
        content: `Architectural studios across Scandinavia, Japan, and Canada are breaking records with cross-laminated timber towers reaching upwards of 30 stories.

Beyond offering superior acoustic dampening and natural interior biophilic aesthetics, timber structures sequester hundreds of metric tons of atmospheric carbon throughout their building lifecycle compared to steel and concrete equivalents.`,
        category: 'World',
        image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1200&q=80',
        tags: ['Architecture', 'Urban Planning', 'Sustainability', 'Design'],
        author: users[2]._id,
        views: 1980,
        isFeatured: false,
        isBreaking: false,
        comments: [],
      },
    ];

    const insertedNews = await News.insertMany(articles);
    console.log(`Successfully seeded ${insertedNews.length} news articles!`);

    await Contact.create({
      name: 'David Miller',
      email: 'david@example.com',
      subject: 'Inquiry regarding editorial partnership',
      message: 'Hello Global Pulse team, I would love to discuss syndication rights for your technology column.',
    });
    console.log('Seeded sample contact inquiry.');

    console.log('\n--- SEEDING COMPLETED SUCCESSFULLY ---');
    console.log('Demo Credentials:');
    console.log('Email: sarah@globalpulse.news | Password: password123 (Admin)');
    console.log('Email: marcus@globalpulse.news | Password: password123 (User/Author)');
    console.log('Email: elena@globalpulse.news  | Password: password123 (User/Author)');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

seedData();
