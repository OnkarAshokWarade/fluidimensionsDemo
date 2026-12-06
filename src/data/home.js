// Homepage copy, drawn from the FluiDimensions company document (websitecentral_aboutus_vision.docx)
// and the Homepage Content & Design Blueprint. Keep claims factual; confirm project details before publishing.
import { industryPages, technologiesPage, cafePage, CONTACT_PATH, CONTACT } from './site';
import { PROOF, VALUES } from './doc';

export const hero = {
  eyebrow: 'Your engineering solutions & digital innovation partner',
  h1: 'Solving Complex Engineering Challenges. Driving Better Performance.',
  tagline: 'Understand. Optimise. Innovate.',
  body: 'FluiDimensions provides integrated engineering consulting and technology-driven solutions to help industries understand complex processes, improve equipment performance and solve challenging engineering problems.',
  primary: 'Discuss an Engineering Challenge',
  secondary: 'Explore Our Services',
};

export const capabilitiesSection = {
  heading: 'Engineering Knowledge. Integrated Solutions.',
  intro:
    'Industrial challenges often span several disciplines. Solving them draws on an understanding of the process, the equipment, the underlying physics and the way the system operates. FluiDimensions brings these perspectives together, combining engineering expertise with simulation, design and advanced technologies to develop practical solutions.',
  cards: [
    { icon: 'ion:analytics-outline', tone: 'capability.simulation', title: 'Engineering Simulation', desc: 'CFD, FEA and multiphysics analysis to understand complex flow, thermal, structural and equipment behaviour.', to: '/engineering-simulation/' },
    { icon: 'ion:flask-outline', tone: 'capability.process', title: 'Chemical Engineering & Process Consulting', desc: 'Process understanding, modelling, troubleshooting and optimisation to support better process and operating decisions.', to: '/chemical-engineering-process-consulting/' },
    { icon: 'ion:construct-outline', tone: 'capability.design', title: 'Engineering Design', desc: 'Engineering design and evaluation to improve equipment performance and support practical design decisions.', to: '/engineering-design/' },
    { icon: 'ion:stats-chart-outline', tone: 'capability.data', title: 'Machine Learning & Data Intelligence', desc: 'Data-driven modelling and predictive methods to extract insight from process and engineering data.', to: '/machine-learning-data-intelligence/' },
    { icon: 'ion:code-slash-outline', tone: 'capability.software', title: 'Software & Automation', desc: 'Custom engineering software, workflow automation and integration to make engineering methods more accessible and efficient.', to: '/software-automation/' },
    { icon: 'ion:git-network-outline', tone: 'capability.digital', title: 'Digital Engineering', desc: 'Connecting engineering models, simulation and operational information to support analysis, prediction and better decisions.', to: '/software-automation/' },
  ],
};

// Short introductions from the Homepage Content & Design Blueprint.
export const industrySummaries = {
  '/industries/chemical-process/': 'Process and equipment challenges involving flow, heat and mass transfer, combustion, separation and process performance.',
  '/industries/cement/': 'Pyro-process and plant equipment challenges, including cyclones, combustion, calcination, gas distribution and pressure losses.',
  '/industries/pharmaceuticals/': 'Process and reactor engineering challenges involving mixing, scale-up, process consistency and performance prediction.',
  '/industries/oil-gas/': 'Engineering analysis of separation systems, multiphase equipment, combustion, fire scenarios and mechanical performance.',
};

export const industriesSection = {
  heading: 'Engineering Solutions for Demanding Industries',
  intro:
    'Different industries face different process, equipment and performance challenges. Our engineering approach is shaped around the requirements of each application, combining process knowledge, analysis and technology to address the problem that matters to the customer.',
  cards: industryPages.map((page) => ({ path: page.path, label: page.label, desc: industrySummaries[page.path] ?? page.intro })),
};

export const approachSection = {
  heading: 'From Engineering Understanding to Practical Solutions',
  intro:
    "We begin by understanding the customer's process, equipment, operating conditions and objectives. We then select the engineering methods and technologies appropriate to the challenge, analyse the system and translate the findings into practical recommendations or deliverables. This is our general approach, adapted to each project.",
  steps: [
    ['Understand the challenge', 'Understand the process, equipment, operating conditions, constraints and desired outcome.'],
    ['Apply engineering knowledge', 'Bring together relevant engineering principles, process understanding and suitable analytical methods.'],
    ['Analyse and develop solutions', 'Use modelling, simulation, design evaluation and data-driven methods to investigate performance and identify improvement opportunities.'],
    ['Translate insight into action', 'Provide engineering recommendations, design inputs, models, tools or other agreed deliverables that support customer decisions.'],
  ].map(([title, desc], index) => ({ n: String(index + 1).padStart(2, '0'), title, desc })),
};

export const experienceSection = {
  heading: 'Engineering Insight Backed by Practical Experience',
  intro:
    'Our work spans challenging flow, thermal, combustion, multiphase and process-engineering applications. We use engineering analysis to understand equipment and process behaviour, investigate root causes and support better engineering decisions.',
  projects: PROOF.map((p) => ({ ...p, to: { cement: '/industries/cement/', pharma: '/industries/pharmaceuticals/', 'oil-gas': '/industries/oil-gas/', software: '/software-automation/' }[p.to] })),
};

export const technologiesSection = {
  heading: 'The Right Technology, Applied with Engineering Understanding',
  body: [
    'Engineering software and advanced technologies are most valuable when they are applied in the context of a real engineering problem. FluiDimensions works with engineering simulation, process modelling, system simulation, molecular modelling and data-driven technologies, helping customers evaluate, apply and integrate tools into their engineering workflows.',
    'Our support can include software-related consultation, training, proof-of-concept studies, application support and integration, depending on the platform and project requirements.',
  ],
  areas: ['CFD & FEA', 'Process modelling', 'System simulation', 'Molecular modelling', 'Machine learning', 'Custom software'],
  cta: 'Explore Engineering Technologies & Software',
  to: technologiesPage.path,
};

export const whySection = {
  heading: 'Engineering Perspective. Practical Outcomes.',
  items: [
    ['Integrated engineering expertise', 'We bring together process understanding, engineering principles, simulation and technology to address problems that cross traditional discipline boundaries.', 'ion:git-merge-outline'],
    ['Complex problem-solving', 'We work on challenging flow, multiphase, combustion, thermal and equipment-related engineering problems.', 'ion:extension-puzzle-outline'],
    ['Insight beyond the analysis', 'We focus on interpreting engineering results in the context of actual process and equipment behaviour, and translating them into useful recommendations.', 'ion:bulb-outline'],
    ['Technology applied with purpose', 'We select and combine appropriate tools and methods to serve the engineering objective, so the objective always leads and the technology follows.', 'ion:options-outline'],
  ].map(([title, text, icon]) => ({ title, text, icon })),
};

export const visionSection = {
  quote: 'Engineering expertise, combined with digital innovation and the right technologies, can help businesses solve complex challenges, make better decisions and continuously improve.',
  vision:
    'Our vision is to be the engineering solutions partner of choice for organisations striving to drive engineering and digital innovation, improve effectiveness, enhance efficiency and achieve sustainable performance.',
  leader: {
    heading: 'Over 25 years across industry, research and technology development',
    body: 'FluiDimensions is led by a chemical engineering professional with a Ph.D. and postdoctoral research experience, with senior technical and managerial roles at UOP India and Aditya Birla Science and Technology Centre.',
  },
};

export const valuesSection = {
  heading: 'Passion. Integrity. Commitment.',
  items: VALUES.map(([title, subtitle, text]) => ({ title, subtitle, text })),
};

export const cafeSection = {
  heading: 'Bring a Challenge. Share an Idea. Explore a Solution.',
  body: 'Engineering Café is a place for engineering conversations, technical questions and the exchange of ideas. Whether you are exploring a process challenge, considering a modelling approach or simply interested in discussing an engineering topic, we welcome the conversation.',
  cta: 'Visit Engineering Café',
  to: cafePage.path,
};

export const finalCta = {
  heading: 'Have an Engineering Challenge to Solve?',
  body: 'Whether you need to understand a complex process, investigate equipment performance, evaluate a design or develop a technology-enabled engineering solution, FluiDimensions can work with you to explore the challenge and identify a practical way forward.',
  primary: 'Discuss Your Engineering Challenge',
  secondary: 'Contact FluiDimensions',
};

export const organizationJsonLd = (siteUrl) => ({
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': `${siteUrl}/#organization`,
      name: 'FluiDimensions',
      url: `${siteUrl}/`,
      logo: `${siteUrl}/logo.png`,
      slogan: 'Understand. Optimise. Innovate.',
      description: 'Engineering solutions and digital innovation partner for industrial process and equipment challenges.',
      email: CONTACT.email,
      telephone: CONTACT.phone,
      address: {
        '@type': 'PostalAddress',
        streetAddress: CONTACT.address.street,
        addressLocality: CONTACT.address.locality,
        addressRegion: CONTACT.address.region,
        postalCode: CONTACT.address.postalCode,
        addressCountry: CONTACT.address.country,
      },
      // TODO(confirm): add sameAs profile URLs (LinkedIn etc.) once confirmed.
    },
    { '@type': 'WebSite', '@id': `${siteUrl}/#website`, url: `${siteUrl}/`, name: 'FluiDimensions', publisher: { '@id': `${siteUrl}/#organization` } },
  ],
});

export { CONTACT_PATH };
