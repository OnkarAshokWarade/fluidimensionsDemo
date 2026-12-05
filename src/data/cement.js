// Cement industry page copy, as supplied by the client. Keep the wording verbatim.
// Block types: a string is a paragraph; { list } is a bulleted list; { label } introduces the block after it.

export const cementHero = {
  h1: 'Engineering Solutions for the Cement Industry',
  lead: 'Improving Plant Performance. Reducing Energy Consumption and Emissions.',
};

export const cementOverview = [
  'Cement manufacturing is an energy-intensive process in which small improvements in process efficiency, combustion, equipment performance and material handling can have a significant impact on plant operation.',
  'FluiDimensions works with the cement industry to address engineering challenges across the pyro-process and associated equipment. We combine cement process understanding, engineering analysis, process modelling, combustion modelling, equipment design and customised engineering software to help improve plant performance.',
  'Our work focuses on practical engineering outcomes: improving process efficiency, reducing pressure losses, addressing emissions-related challenges, improving equipment performance and enabling better engineering decisions.',
];

export const cementTabs = [
  {
    id: 'process',
    tab: 'Process Engineering and Pyro-Process Optimisation',
    title: 'Process Engineering and Pyro-Process Optimisation',
    body: [
      'The performance of a cement plant’s pyro-section depends on the interaction of its kiln, calciner, preheater cyclones, gas flows, combustion systems and material streams. Looking at individual equipment in isolation may not reveal the factors limiting overall performance.',
      'FluiDimensions has developed process models to analyse the performance of the integrated pyro-section. We use process understanding and engineering modelling to investigate operating conditions, identify performance constraints and evaluate potential improvements.',
      { label: 'Areas of work include:' },
      { list: [
        'Integrated pyro-section performance modelling and analysis',
        'Evaluation of process and operating conditions',
        'Assessment of combustion and calcination performance',
        'Investigation of opportunities to improve thermal efficiency',
        'Evaluation of operating strategies involving fuel, air and raw meal distribution',
      ] },
    ],
    deliver: [
      'Integrated process models for performance assessment',
      'Analysis of process bottlenecks and operating constraints',
      'Evaluation of alternative operating conditions',
      'Engineering recommendations for process performance improvement',
    ],
  },
  {
    id: 'combustion',
    tab: 'Combustion Engineering and Emissions Reduction',
    title: 'Combustion Engineering and Emissions Reduction',
    body: [
      'Combustion performance in the kiln and calciner influences fuel utilisation, process stability and the formation of pollutants. Changes in fuel characteristics, burner configuration, air distribution and operating conditions can affect combustion behaviour and emissions.',
      'FluiDimensions has developed and validated coal combustion models for kiln burner design, undertaken burner design work involving coal, petcoke and alternative fuels, and investigated calciner operating strategies for NOx reduction.',
      { label: 'Our work includes:' },
      { list: [
        'Kiln burner design and evaluation',
        'Combustion modelling for coal, petcoke and alternative fuels',
        'Evaluation of fuel and air distribution',
        'Investigation of CO and NOx formation and reduction opportunities',
        'Calciner modelling to evaluate raw meal split, tertiary air split and fuel split',
        'Assessment of combustion efficiency and alternative fuel utilisation',
      ] },
    ],
    deliver: [
      'Combustion and burner design assessments',
      'Evaluation of fuel and air distribution strategies',
      'Modelling-based assessment of combustion performance',
      'Engineering recommendations for emissions-related improvements',
      'Assessment of alternative fuel operating strategies',
    ],
  },
  {
    id: 'equipment',
    tab: 'Equipment Engineering and Design Improvement',
    title: 'Equipment Engineering and Design Improvement',
    body: [
      'Equipment performance has a direct influence on plant capacity, energy consumption, reliability and maintenance. Flow distribution, pressure drop, collection efficiency and equipment geometry can all affect how effectively an installation operates.',
      'FluiDimensions applies engineering analysis and design evaluation to investigate equipment performance and identify practical modifications.',
      'FluiDimensions has undertaken cyclone redesign studies aimed at reducing pressure losses while maintaining or improving particle collection performance.',
      { label: 'Our experience includes:' },
      { list: [
        'Preheater cyclones: Evaluation and redesign to reduce pressure drop while improving collection efficiency.',
        'Electrostatic precipitators: Improvement of collection efficiency through guide-vane modifications',
        'Bag filters: Design evaluation and modifications aimed at improving bag life and reducing pressure drop',
        'Ducting networks: Redesign and evaluation to reduce pressure losses',
        'Kiln and calciner systems: Engineering analysis supporting combustion and process performance improvement',
      ] },
      'The objective is not simply to analyse equipment, but to understand the factors affecting its performance and identify design or operating changes that can make a practical difference.',
    ],
    deliver: [
      'Equipment performance assessments',
      'Design evaluation and modification recommendations',
      'Flow-distribution and pressure-drop assessments',
      'Engineering inputs for equipment upgrades and redesign',
      'Recommendations addressing collection performance and equipment operation',
    ],
  },
  {
    id: 'modelling',
    tab: 'Engineering Modelling, Simulation and Analysis',
    title: 'Engineering Modelling, Simulation and Analysis',
    body: [
      'Complex flow, combustion and heat-transfer behaviour can be difficult to assess using conventional calculations alone. Advanced engineering modelling can provide a more detailed understanding of what is happening inside equipment and across process systems.',
      'FluiDimensions uses appropriate modelling and simulation methods to investigate engineering problems, support design decisions and evaluate potential improvements.',
      { label: 'Depending on the problem, these may include:' },
      { list: [
        'Computational Fluid Dynamics (CFD)',
        'Gas-solid and multiphase flow modelling',
        'Combustion and reacting-flow modelling',
        'Heat and mass transfer analysis',
        'Process modelling and integrated system analysis',
      ] },
      'These methods support our process, combustion and equipment engineering work. They are not the end product in themselves: the emphasis is on interpreting the results in the context of actual plant behaviour and translating them into useful engineering decisions.',
    ],
    deliver: [
      'Engineering models and simulation studies',
      'Flow, combustion and thermal performance assessments',
      'Identification of performance limitations and potential causes',
      'Design comparisons and evaluation of alternatives',
      'Engineering interpretation and recommendations',
    ],
  },
  {
    id: 'software',
    tab: 'Engineering Software and Automation',
    title: 'Engineering Software and Automation',
    body: [
      'Engineering analysis can involve repetitive calculations, design iterations and simulation workflows. Purpose-built software can make these activities more accessible, consistent and efficient.',
      'For a cement producer’s R&D team, FluiDimensions developed a customised application for automated cyclone design and CFD simulation. The application enabled plant engineers to evaluate cyclone design parameters and operating conditions, automate parts of the engineering workflow and investigate design alternatives without requiring specialist CFD expertise for every iteration.',
      { label: 'Our broader software and automation capabilities include:' },
      { list: [
        'Custom engineering applications',
        'Automation of design and analysis workflows',
        'Integration of engineering models and software tools',
        'User-friendly interfaces for specialised engineering calculations and evaluations',
      ] },
    ],
    deliver: [
      'Custom engineering software applications',
      'Automated design and analysis workflows',
      'Tools that make engineering methods more accessible to plant and R&D teams',
      'More efficient evaluation of design and operating alternatives',
    ],
  },
];

export const cementPartner = {
  heading: 'An Engineering Partner for the Cement Industry',
  text: 'Whether the challenge involves combustion, process efficiency, equipment performance, emissions or engineering workflow automation, FluiDimensions can bring together the relevant engineering knowledge and analytical capabilities to investigate it.',
  tagline: 'Solving Complex Engineering Challenges. Driving Better Performance.',
  button: 'Discuss an Engineering Challenge with FluiDimensions',
};
