// Oil & gas industry page copy, as supplied by the client (oil and gas industry.docx). Keep the wording verbatim.
// Block types: p paragraph, h bold sub-heading, note information box, list one box, pair two boxes side by side.

export const oilgasHero = {
  h1: 'Engineering Solutions for the Oil & Gas Industry',
  lead: 'Understanding Complex Engineering Challenges. Improving Equipment and Process Performance.',
};

export const oilgasOverview = [
  'Oil and gas facilities operate with complex fluids, multiphase systems, high temperatures, high pressures and demanding safety and reliability requirements. Equipment performance depends on the interaction of fluid flow, heat transfer, chemical reactions, combustion and mechanical behaviour.',
  'Challenges such as inefficient phase separation, poor mixing, inadequate reactor performance, combustion inefficiencies, equipment degradation and fire hazards require a sound understanding of the underlying engineering phenomena.',
  'FluiDimensions helps investigate these challenges through computational fluid dynamics (CFD), finite element analysis (FEA), multiphase flow modelling, combustion modelling and engineering analysis.',
  'Our experience includes oil and gas separation systems, storage tank mixing, inline mixers, multiphase reactors, roasters, flue gas desulphurisation systems and fire modelling. We combine this experience with broader engineering capabilities developed across other process industries to help customers evaluate equipment performance, investigate root causes and develop practical engineering solutions.',
];

export const oilgasHelpHeading = 'Where We Can Help';

const deliver = 'What this can deliver';

export const oilgasTabs = [
  {
    id: 'separation',
    tab: 'Oil, Gas and Water Separation Systems',
    title: 'Oil, Gas and Water Separation Systems',
    blocks: [
      { p: 'Efficient separation of oil, gas and water is essential to the performance of upstream production facilities. Separator performance can be influenced by inlet flow conditions, phase distribution, droplet behaviour, internal geometry and operating conditions.' },
      { p: 'Poor flow distribution, inadequate residence time, liquid carryover, gas carry-under and ineffective separation can affect production performance and downstream equipment.' },
      { p: 'FluiDimensions uses multiphase CFD modelling to investigate the flow behaviour inside two-phase and three-phase separators and evaluate equipment configurations and operating conditions.' },
      { pair: [
        { title: 'Our areas of work include', items: [
          'Two-phase gas-liquid separators',
          'Three-phase oil-gas-water separators',
          'Multiphase flow distribution and separation behaviour',
          'Evaluation of separator geometry and internal configurations',
          'Assessment of flow patterns and equipment performance',
        ] },
        { title: deliver, items: [
          'Separator performance assessments',
          'Flow distribution and phase separation analysis',
          'Evaluation of alternative equipment configurations',
          'Identification of potential causes of poor separation performance',
          'Engineering recommendations for design and operating improvements',
        ] },
      ] },
    ],
  },
  {
    id: 'mixing',
    tab: 'Storage Tank Mixing and Inline Mixers',
    title: 'Storage Tank Mixing and Inline Mixers',
    blocks: [
      { p: 'Mixing is important in several oil and gas operations, from maintaining uniformity in storage tanks to achieving the required blending and dispersion in process streams.' },
      { p: 'In heavy-oil storage tanks, inadequate mixing can contribute to non-uniform temperature and material distribution, sludge accumulation and difficulties in maintaining consistent tank contents. Rotating jet mixing systems offer an approach to improving circulation and mixing within large storage tanks.' },
      { p: 'FluiDimensions has worked on the modelling and analysis of rotating jet mixing systems for heavy-oil storage tanks.' },
      { p: 'Our engineering work also includes inline mixers, where flow behaviour, mixing effectiveness, pressure drop and equipment configuration are important considerations.' },
      { pair: [
        { title: 'Areas of work include', items: [
          'Rotating jet mixing systems in heavy-oil storage tanks',
          'Tank circulation and mixing performance',
          'Evaluation of jet configuration and operating conditions',
          'Inline static mixer performance',
          'Mixing and flow distribution in process lines',
          'Assessment of pressure drop and mixing effectiveness',
        ] },
        { title: deliver, items: [
          'Tank mixing performance assessments',
          'Evaluation of rotating jet configurations',
          'Flow and circulation analysis',
          'Inline mixer performance evaluations',
          'Design and operating recommendations to improve mixing performance',
        ] },
      ] },
    ],
  },
  {
    id: 'multiphase',
    tab: 'Multiphase Reactors and Process Equipment',
    title: 'Multiphase Reactors and Process Equipment',
    blocks: [
      { p: 'Many oil and gas processes involve complex interactions between gas, liquid and solid phases. The performance of multiphase reactors and related equipment depends on flow distribution, mixing, phase interaction, residence time, heat transfer and reaction behaviour.' },
      { p: 'Understanding these interactions is important when investigating process limitations, evaluating equipment designs or considering changes in operating conditions.' },
      { p: 'FluiDimensions brings experience in multiphase reactor modelling and engineering analysis, supported by CFD capabilities developed across a range of process industries.' },
      { pair: [
        { title: 'Our areas of work include', items: [
          'Gas-liquid and gas-liquid-solid flow modelling',
          'Multiphase reactor hydrodynamics',
          'Mixing and phase distribution',
          'Evaluation of reactor and equipment configurations',
          'Investigation of heat and mass transfer behaviour',
          'Analysis of operating conditions and equipment performance',
        ] },
        { title: deliver, items: [
          'Multiphase flow and reactor performance assessments',
          'CFD models of complex process equipment',
          'Evaluation of equipment design alternatives',
          'Identification of potential flow and mixing limitations',
          'Engineering recommendations for improved equipment performance',
        ] },
      ] },
    ],
  },
  {
    id: 'combustion',
    tab: 'Combustion, Roasters and Thermal Process Equipment',
    title: 'Combustion, Roasters and Thermal Process Equipment',
    blocks: [
      { p: 'Combustion and thermal processes are important in several oil and gas operations. Their performance depends on fuel characteristics, air distribution, mixing, reaction kinetics, residence time and heat transfer.' },
      { p: 'FluiDimensions has experience in combustion modelling and the analysis of thermal process equipment, including roasters and associated cooling systems.' },
      { p: 'We use CFD-based combustion and thermal analysis to investigate flow, temperature distribution, combustion behaviour and equipment performance.' },
      { pair: [
        { title: 'Our areas of work include', items: [
          'Combustion modelling',
          'Catalyst roaster and cooler performance',
          'Fuel and air distribution',
          'Temperature distribution and thermal behaviour',
          'Evaluation of combustion and operating conditions',
          'Flue Gas Desulphurisation (FGD) systems and flow-related performance',
        ] },
        { title: deliver, items: [
          'Combustion and thermal performance assessments',
          'Flow and temperature distribution analysis',
          'Evaluation of equipment configurations',
          'Identification of potential performance limitations',
          'Engineering recommendations for equipment and process improvement',
        ] },
      ] },
    ],
  },
  {
    id: 'fire',
    tab: 'Fire Modelling and Thermal Consequence Analysis',
    title: 'Fire Modelling and Thermal Consequence Analysis',
    blocks: [
      { p: 'Fire incidents involving hydrocarbon storage and process facilities can expose equipment, structures and personnel to severe thermal loads. Understanding fire behaviour and the resulting thermal exposure is important when evaluating facility safety and potential consequences.' },
      { p: 'FluiDimensions has CFD modelling capabilities for analysing hydrocarbon fire scenarios, including pool fires in oil storage facilities and jet fires.' },
      { pair: [
        { title: 'Our work in this area includes', items: [
          'Pool-fire modelling in oil storage tanks and containment areas',
          'Jet-fire modelling',
          'Prediction of fire behaviour and thermal fields',
          'Evaluation of thermal radiation and heat exposure',
          'Assessment of potential safety zones and thermal consequences',
        ] },
        { title: deliver, items: [
          'CFD-based pool-fire and jet-fire simulations',
          'Fire behaviour and thermal-field predictions',
          'Thermal radiation and heat-exposure assessments',
          'Consequence analysis for defined fire scenarios',
          'Engineering inputs to support facility safety studies and risk assessments',
        ] },
      ] },
      { p: 'CFD-based fire modelling can help investigate how fire behaviour and thermal exposure vary with scenario conditions, geometry and surroundings.' },
    ],
  },
  {
    id: 'fea',
    tab: 'Structural and Mechanical Engineering Using FEA',
    title: 'Structural and Mechanical Engineering Using FEA',
    blocks: [
      { p: 'Oil and gas equipment and structures can experience demanding mechanical and thermal loads during operation. Understanding their structural response is important when evaluating design adequacy, investigating potential failure mechanisms or considering equipment modifications.' },
      { p: 'FluiDimensions applies finite element analysis (FEA) to investigate structural and mechanical behaviour under defined loading conditions.' },
      { pair: [
        { title: 'Depending on the equipment and project requirements, our work can include', items: [
          'Structural stress and deformation analysis',
          'Evaluation of mechanical and thermal loading',
          'Assessment of equipment components and supporting structures',
          'Design evaluation and comparison of alternatives',
          'Investigation of structural response to operating conditions',
        ] },
        { title: deliver, items: [
          'Structural and mechanical performance assessments',
          'Stress and deformation analysis',
          'Evaluation of design alternatives',
          'Identification of critical regions under specified loading conditions',
          'Engineering recommendations to support design improvement',
        ] },
      ] },
    ],
  },
  {
    id: 'beyond',
    tab: 'Beyond Conventional Simulation: Extending Engineering and Digital Capabilities',
    title: 'Beyond Conventional Simulation: Extending Engineering and Digital Capabilities',
    blocks: [
      { p: 'The engineering challenges in oil and gas are not limited to individual equipment or simulation studies. There are opportunities to combine process understanding, physics-based models, operational data and software to improve the way equipment and facilities are monitored, evaluated and operated.' },
      { p: 'FluiDimensions has developed broader capabilities in process modelling, engineering software, automation, machine learning and data intelligence through work across different industries. These capabilities can be explored and applied to relevant oil and gas challenges.' },
      { h: 'Process Modelling and Engineering Integration' },
      { p: 'Process models can help evaluate operating conditions, process alternatives and interactions between equipment across a system.' },
      { p: 'Our broader process engineering capabilities can support process analysis, equipment evaluation and what-if studies, complementing detailed CFD and FEA investigations.' },
      { h: 'Machine Learning and Industrial Data Intelligence' },
      { p: 'Industrial operating data can provide valuable information about equipment and process behaviour. Machine learning methods can help identify patterns, predict selected performance indicators and support better-informed operational decisions.' },
      { p: 'FluiDimensions is interested in developing applications for oil and gas operations where data-driven methods can complement engineering understanding.' },
      { h: 'Digital Twins and Predictive Engineering' },
      { p: 'Digital twins offer opportunities to connect engineering models, equipment information and operational data to provide a more comprehensive understanding of equipment and process performance.' },
      { p: 'FluiDimensions aims to develop applications in this area by bringing together physics-based modelling, reduced-order models, machine learning and customised software.' },
      { p: 'Potential applications could include equipment performance prediction, process monitoring, operational optimisation and engineering decision support.' },
      { note: 'These are strategic development areas for FluiDimensions in the oil and gas sector. Their implementation would be shaped around customer requirements, available data and the engineering problem being addressed.' },
    ],
  },
];

export const oilgasPartner = {
  heading: 'An Engineering Partner for the Oil & Gas Industry',
  text: [
    'Whether the challenge involves separation performance, tank mixing, multiphase flow, combustion, fire modelling or structural integrity, FluiDimensions brings engineering analysis and simulation capabilities to investigate complex equipment and process behaviour.',
    'We also bring broader process engineering, software and data intelligence capabilities that can be applied to emerging challenges in the sector.',
    "We believe effective engineering solutions begin with understanding the customer's problem, investigating it in depth and working together to develop a practical way forward.",
  ],
  tagline: 'Solving Complex Engineering Challenges. Driving Better Performance.',
  button: 'Discuss an Oil & Gas Engineering Challenge with FluiDimensions',
};
