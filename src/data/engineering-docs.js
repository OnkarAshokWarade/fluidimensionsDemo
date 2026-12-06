// Engineering page content, from "Engineering page by me.docx".
// Three pages draw on this file: Engineering Simulation (services), Machine Learning & Data Intelligence and
// Software & Automation. Edit wording here; the layout lives in src/components/pages/DocSection.astro.
//
// Block kinds: p (paragraphs), list (bullets; [label, text] pairs get a bold label), cards (numbered capability
// cards), groups (titled sub-lists), stages (numbered steps), image, callout.

// ---------------------------------------------------------------------------------------------------------
// ENGINEERING SIMULATION: CFD, FEA, multiphase flow, combustion and other specialisations
// ---------------------------------------------------------------------------------------------------------
export const simServicesIntro = {
  eyebrow: 'Services',
  heading: 'Our Engineering Simulation Services',
  lead: 'CFD, FEA, multiphase flow, combustion and other specialisations.',
  // Each specialisation follows the same three-part structure: what we do, the engineering challenges we
  // address, and where it applies.
  structure: [
    ['What we do', 'A brief explanation of the technical capability.'],
    ['Engineering challenges we address', 'The problems customers will recognise.'],
    ['Applications', 'Equipment, processes and industries where the capability is relevant.'],
  ],
};

export const simServices = [
  // 1 ---------------------------------------------------------------------------------------------------
  {
    id: 'cfd',
    short: 'CFD',
    icon: 'ion:water-outline',
    title: 'Computational Fluid Dynamics (CFD)',
    subtitle: 'Understanding and improving fluid flow and transport phenomena',
    blocks: [
      { kind: 'h', title: 'What we do' },
      { kind: 'p', paras: ['We use advanced CFD modelling to understand complex fluid flow behaviour and its interaction with heat transfer, mass transfer, chemical reactions and equipment geometry. Our approach helps engineers investigate performance limitations, identify design improvements and optimise equipment and processes.'] },
      { kind: 'split',
        image: { src: '/images/cfd-heat-exchanger-velocity.webp', alt: 'CFD result showing velocity contours and flow trajectories inside a shell-and-tube heat exchanger, with the inlet jet and flow through the tube bank', caption: 'CFD velocity contours and flow trajectories inside a shell-and-tube heat exchanger.', w: 1400, h: 803 },
        right: [
          { kind: 'list', title: 'Engineering challenges we address', items: [
            'Flow distribution, pressure drop and hydraulic performance',
            'Heat and mass transfer limitations',
            'Equipment performance and process bottlenecks',
            'Flow-induced problems and design optimisation',
          ] },
          { kind: 'p', title: 'Typical applications', paras: ['Process equipment, industrial furnaces, reactors, cyclones, separators, ducts, heat exchangers and other flow-related systems.'] },
        ] },
    ],
  },

  // 2 ---------------------------------------------------------------------------------------------------
  {
    id: 'multiphase',
    short: 'Multiphase Flow',
    icon: 'ion:layers-outline',
    title: 'Multiphase Flow and Reactor Engineering',
    subtitle: 'Understanding complex phase interactions. Optimising reactor performance. Advancing process and equipment design.',
    blocks: [
      { kind: 'p', title: 'Multiphase flow', paras: ['Multiphase flows, where gas, liquid or solid phases coexist and interact, are essential across energy, manufacturing, aerospace and environmental engineering.'] },
      { kind: 'p', title: 'Solving complex interactions between multiple phases', paras: ['We specialise in modelling complex multiphase systems involving gas, liquid and solid phases, where interactions between phases govern process behaviour and equipment performance. Our expertise includes understanding phase distribution, interfacial phenomena, mixing, transport and flow dynamics.'] },
      { kind: 'list', title: 'Engineering challenges we address', items: [
        'Gas-liquid and gas-liquid-solid flow behaviour',
        'Phase distribution, holdup and interfacial area',
        'Mixing, dispersion and separation',
        'Multiphase transport and mass transfer',
        'Performance of multiphase reactors and process equipment',
      ] },
      { kind: 'p', title: 'What is Multiphase Flow Modelling?', paras: [
        'Multiphase flow modelling involves the numerical analysis and simulation of systems in which two or more phases, such as gas, liquid and solids, interact with one another. The behaviour of these systems is governed by complex interactions involving fluid dynamics, turbulence, interfacial forces, heat and mass transfer, particle dynamics and, in many applications, chemical reactions.',
        'Using advanced Computational Fluid Dynamics (CFD) and multiphase modelling approaches, we investigate phase distribution, flow patterns, mixing, dispersion, residence time, interfacial phenomena and transport processes to understand and improve the performance of multiphase equipment and reactors.',
        'At FluiDimensions, we combine multiphase flow modelling with chemical engineering principles, process modelling and equipment design to address complex challenges involving multiphase systems across process and allied industries.',
      ] },
      { kind: 'h', title: 'Our Integrated Multiphase Engineering Capabilities' },
      { kind: 'cards', items: [
        {
          title: 'CFD and Multiphase Flow Modelling',
          paras: [
            'We employ advanced computational fluid dynamics and multiphase modelling techniques to investigate the complex interactions between gas, liquid and solid phases. Our analyses provide insights into phase distribution, hydrodynamics, interfacial phenomena, mixing characteristics, particle behaviour and transport processes within multiphase equipment.',
            'We select appropriate modelling frameworks based on the physical characteristics of the system, including phase properties, particle size distribution, flow regimes, interphase interactions and the dominant transport mechanisms. This enables us to investigate equipment performance, identify hydrodynamic limitations, evaluate design alternatives and develop strategies for process and equipment optimisation.',
          ],
          subtitle: 'Multiphase Physics and Modelling Expertise',
          intro: 'Our expertise encompasses a range of multiphase flow phenomena, numerical approaches and coupled physical models. Depending on the nature of the application and the underlying physics, we employ appropriate modelling strategies to represent phase interactions and transport behaviour.',
          items: [
            ['Eulerian–Eulerian Modelling', 'Modelling of gas-liquid, gas-solid and liquid-solid systems by treating individual phases as interpenetrating continua. Applications include bubble columns, fluidised beds, slurry systems and other multiphase reactors.'],
            ['Eulerian–Lagrangian Modelling', 'Tracking individual particles, droplets or bubbles within a continuous fluid phase to investigate particle trajectories, dispersion, interactions and transport behaviour.'],
            ['Hybrid Multiphase Modelling', 'Combining continuum and discrete-phase representations to address systems with complex phase interactions, varying particle concentrations and particle dynamics.'],
            ['Discrete Element Method (DEM)', 'Modelling particle motion, collisions, contact forces and granular behaviour in particulate systems.'],
            ['CFD–DEM Coupling', 'Integrating fluid flow simulations with discrete element modelling to investigate fluid-particle interactions, momentum exchange, granular dynamics and particle transport in fluidised beds and other particulate systems.'],
            ['Interphase Momentum Transfer', 'Modelling of drag, lift, virtual mass, turbulent dispersion and other interfacial forces governing phase interactions and distribution.'],
            ['Fluid–Thermal Coupling', 'Integrated modelling of multiphase hydrodynamics and heat transfer, including phase-wise temperature distributions, thermal interactions and energy transport.'],
            ['Mass Transfer and Interfacial Phenomena', 'Modelling of interphase mass transfer, gas-liquid transfer, dissolution, evaporation and other transport processes influenced by interfacial area and phase interactions.'],
            ['Reactive Multiphase Flows', 'Modelling of systems involving chemical reactions alongside multiphase flow, heat transfer and mass transfer, including reaction kinetics and species transport.'],
            ['Population Balance Modelling', 'Analysis of particle, bubble or droplet size distributions and their evolution through mechanisms such as coalescence, breakage, growth and agglomeration.'],
          ],
        },
        {
          title: 'Process and Equipment Design',
          paras: [
            'We apply chemical engineering principles and multiphase flow understanding to the design, evaluation and improvement of process equipment and multiphase reactors. Our work covers equipment configuration, sizing, geometry development, internals design, phase distribution arrangements and integration with the overall process.',
            'By combining engineering calculations, process understanding and simulation-based insights, we support the development of new equipment, design improvements, scale-up studies, retrofits and performance enhancement of existing systems.',
            'Our capabilities extend to the evaluation and design of bubble columns, stirred tanks, fluidised beds, slurry reactors, gas-liquid separators, cyclones, crystallisers and other equipment involving complex multiphase interactions.',
          ],
        },
        {
          title: 'Process Modelling and Optimisation',
          paras: [
            'We develop process models to evaluate the overall performance of multiphase equipment and reactor systems, integrating material and energy balances, phase distribution, reaction kinetics, heat and mass transfer and operating parameters.',
            'We use process modelling alongside CFD and multiphase simulations to connect local hydrodynamic and transport phenomena with equipment-level and plant-level performance. This helps evaluate operating strategies, process modifications, scale-up requirements and design alternatives, identifying opportunities for improved conversion, productivity, energy efficiency and operational reliability.',
          ],
        },
      ] },
      { kind: 'list', title: 'Engineering Challenges We Address', intro: 'Our multiphase engineering and modelling capabilities can help investigate and address:', cols: 2, items: [
        'Phase distribution, holdup and flow regime transitions.',
        'Gas-liquid, gas-solid and liquid-solid interactions.',
        'Bubble, droplet and particle size distribution and dynamics.',
        'Mixing, dispersion, segregation and phase separation.',
        'Interfacial area and interphase momentum, heat and mass transfer.',
        'Particle suspension, fluidisation, settling and transport.',
        'Residence time distribution and reactor hydrodynamics.',
        'Heat and mass transfer limitations in multiphase reactors.',
        'Reaction performance, conversion, selectivity and product quality.',
        'Scale-up challenges and the influence of equipment geometry on performance.',
        'Equipment design limitations, process bottlenecks and operating inefficiencies.',
      ] },
      { kind: 'list', title: 'Application Areas', intro: 'Our multiphase flow and reactor engineering capabilities find applications across process and allied industries, including:', items: [
        ['Gas-Liquid Reactors', 'Bubble columns, stirred tank reactors, airlift reactors and other gas-liquid contacting equipment.'],
        ['Gas-Solid Systems', 'Fluidised beds, circulating fluidised beds, pneumatic conveying systems and particulate processing equipment.'],
        ['Liquid-Solid Systems', 'Slurry reactors, crystallisers, suspension systems and solid-liquid contacting equipment.'],
        ['Separation Equipment', 'Gas-liquid separators, cyclones, hydrocyclones, scrubbers and other phase separation systems.'],
        ['Mixing and Dispersion Equipment', 'Agitated vessels, homogenisation tanks, dispersers and mixing systems.'],
        ['Thermal and Reactive Processing Equipment', 'Multiphase reactors, spray dryers, calciners and other equipment involving coupled flow, heat transfer and chemical reactions.'],
      ] },
      { kind: 'groups', title: 'Key Industry Applications', groups: [
        { t: 'Oil and Gas Production', items: ['Multiphase transport of oil, natural gas and water mixtures through deep-sea pipelines.', 'Separation equipment, slug flow management and enhanced oil recovery.'] },
        { t: 'Energy and Power Generation', items: ['Nuclear Reactors: two-phase boiling, condensation and core cooling dynamics.', 'Thermal Power Plants & Boilers: steam-water circuits and coal combustion in fluidised beds.', 'Renewable & Hydrogen Systems: wave energy converters, electrolysers and cryogenic propellant management.'] },
        { t: 'Chemical and Process Engineering', items: ['Reactors: bubble column reactors, stirred-tank reactors and fluidised bed reactors used for polymers and catalysts.', 'Separation Processes: liquid-liquid extraction, froth flotation in mining and distillation columns.'] },
        { t: 'Aerospace and Automotive', items: ['Aerospace: fuel injection, atomisation, rocket propellant management and aircraft icing and droplet interactions.', 'Automotive: internal combustion engine fuel sprays, urea injection (SCR) after-treatment and oil-spray cooling for electric motors.'] },
        { t: 'Environmental and Civil Engineering', items: ['Sediment transport in rivers, coastal wave mechanics, ship hull hydrodynamics and wastewater treatment aeration.'] },
        { t: 'Consumer Goods, Food and Pharmaceuticals', items: ['Emulsion and foam stability in products like lotions, toothpastes and beverages.', 'Tablet coating, powder mixing and aerosol packaging.'] },
      ] },
      { kind: 'callout', title: 'An Integrated Engineering Approach', paras: [
        'Multiphase reactor performance is governed by the interaction of several physical and chemical phenomena. Hydrodynamics, phase interactions, turbulence, interfacial transport, heat transfer and chemical reactions collectively determine equipment and process performance.',
        'At FluiDimensions, we bring these perspectives together, combining advanced multiphase CFD, coupled physical models, chemical engineering principles, process modelling and equipment design. This integrated approach enables us to address challenges across the complete multiphase system, from understanding fundamental phase interactions to developing practical equipment and process improvements.',
      ] },
    ],
  },

  // 3 ---------------------------------------------------------------------------------------------------
  {
    id: 'fea',
    short: 'FEA',
    icon: 'ion:cube-outline',
    title: 'Finite Element Analysis (FEA)',
    subtitle: 'Understanding structural behaviour. Improving equipment integrity and reliability.',
    blocks: [
      { kind: 'p', title: 'What is FEA?', paras: ['Finite Element Analysis (FEA) is a numerical engineering technique used to evaluate how equipment, components and structures respond to mechanical and thermal loads. By analysing stresses, strains, deformation, temperature distribution and related behaviour, FEA helps assess design adequacy, identify potential failure mechanisms and support engineering design improvements.'] },
      { kind: 'list', title: 'Engineering challenges addressed', intro: 'FEA can help investigate and address:', cols: 2, items: [
        'Excessive stresses, deformation and potential structural failure.',
        'Thermal stresses arising from temperature gradients and thermal cycling.',
        'Fatigue and failure under repeated or fluctuating operating loads.',
        'Buckling and instability of equipment and structural components.',
        'Pressure-induced stresses in vessels, piping and process equipment.',
        'Mechanical integrity of equipment under combined thermal, pressure and operational loads.',
        'Design optimisation, material selection and component weight reduction.',
        'Root-cause investigation of equipment failures and premature damage.',
      ] },
      { kind: 'list', title: 'Application areas', intro: 'FEA finds applications across process and allied industries, including:', items: [
        ['Process equipment', 'Pressure vessels, reactors, columns, heat exchangers, tanks, hoppers and silos.'],
        ['Piping and associated systems', 'Piping networks, pipe supports, nozzles, flanges and connections.'],
        ['Thermal equipment', 'Industrial furnaces, kilns, boilers, calciners, refractory linings and thermally exposed components.'],
        ['Rotating and mechanical equipment', 'Agitators, impellers, shafts, pumps, compressors and associated components.'],
        ['Material handling equipment', 'Conveyors, feeders, chutes, bins and handling systems.'],
        ['Industrial components and assemblies', 'Equipment internals, support structures, fabricated components and machine elements.'],
      ] },
      { kind: 'callout', title: 'How we use FEA', paras: [
        'FluiDimensions uses FEA to help customers understand equipment behaviour, investigate failures and make better design and operational decisions, going beyond the calculation of stresses.',
        'FEA supports engineering assessment and design decisions. Equipment safety and design-code compliance are established through the wider engineering review, and conclusions reflect the quality of the inputs, assumptions, modelling and the applicable design codes.',
      ] },
    ],
  },

  // 4 ---------------------------------------------------------------------------------------------------
  {
    id: 'combustion',
    short: 'Combustion',
    icon: 'ion:flame-outline',
    title: 'Combustion Engineering, Modelling and Equipment Design',
    subtitle: 'Understanding combustion processes. Optimising equipment design. Improving thermal performance.',
    blocks: [
      { kind: 'p', title: 'What is Combustion Modelling?', paras: [
        'Combustion modelling involves the analysis and simulation of fuel combustion processes, integrating fluid flow, turbulence, chemical reactions, heat transfer and species transport. Using Computational Fluid Dynamics (CFD) and process modelling approaches, we investigate combustion behaviour, heat release, temperature distribution and overall system performance.',
        'At FluiDimensions, we combine combustion modelling with chemical engineering expertise, process modelling and equipment design capabilities to support the development, evaluation, troubleshooting and optimisation of industrial combustion systems.',
      ] },
      { kind: 'h', title: 'Our Integrated Combustion Engineering Capabilities' },
      { kind: 'cards', items: [
        {
          title: 'CFD and Combustion Modelling',
          paras: [
            'We use advanced computational fluid dynamics (CFD) and combustion modelling to understand the complex interactions between fluid flow, turbulence, fuel-air mixing, chemical reactions and heat transfer. Our analyses provide insights into flame characteristics, combustion behaviour, temperature distribution, heat release patterns and emissions formation.',
            'We investigate the influence of equipment geometry, burner configuration, fuel characteristics and operating conditions on combustion performance. This helps identify flow and combustion-related limitations, evaluate design alternatives and develop strategies to improve combustion efficiency, thermal performance and emissions.',
          ],
          subtitle: 'Combustion Physics and Modelling Expertise',
          intro: 'Our expertise encompasses a range of combustion phenomena, fuel conversion mechanisms and modelling approaches. Depending on the nature of the application, fuel characteristics and operating conditions, we employ appropriate physical and chemical models to investigate combustion behaviour and system performance.',
          items: [
            ['Premixed and Laminar Flame Propagation', 'Analysis of flame propagation, flame speed, flame structure and stability in premixed combustion systems.'],
            ['Diffusion and Non-premixed Flames', 'Modelling of fuel-air mixing, turbulent diffusion flames, flame structure and heat release.'],
            ['Turbulent Combustion', 'Analysis of turbulence-chemistry interactions using approaches such as Eddy Dissipation, Eddy Dissipation Concept (EDC), Finite Rate Chemistry, Partially Stirred Reactor (PaSR) and other relevant models.'],
            ['Advanced Combustion Models', 'Application of Flamelet-based approaches and Probability Density Function (PDF) methods for modelling complex turbulent combustion phenomena, where appropriate.'],
            ['Solid Fuel Combustion', 'Modelling of solid fuel conversion processes, including devolatilisation, volatile combustion and char oxidation, for coal, biomass and other solid fuels.'],
            ['Combustion Reaction Kinetics', 'Modelling of chemical reaction pathways, reaction rates, fuel conversion and formation of combustion products.'],
            ['Alternative and Multi-fuel Combustion', 'Evaluation of combustion behaviour involving hydrogen, syngas, fuel blends and other alternative fuels, including their influence on flame characteristics, thermal performance and emissions.'],
            ['Pollutant Formation', 'Modelling of emissions such as NOx and CO, including the influence of combustion conditions, temperature and residence time.'],
            ['Radiative Heat Transfer', 'Evaluation of radiative heat transfer in high-temperature combustion systems and its influence on equipment and process performance.'],
          ],
        },
        {
          title: 'Process and Equipment Design',
          paras: [
            'We apply chemical engineering principles and engineering analysis to the design, evaluation and improvement of combustion systems and associated equipment. This includes burner systems, combustion chambers, furnaces, kilns, calciners and other thermal processing equipment.',
            'Our work encompasses equipment configuration, sizing, geometry development, fuel and air distribution arrangements, heat transfer considerations and integration with the overall process. By combining engineering calculations with simulation-based insights, we support new equipment development, design improvements, retrofits and performance enhancement of existing systems.',
          ],
        },
        {
          title: 'Process Modelling and Optimisation',
          paras: [
            'We develop process models to evaluate the overall performance of combustion-based systems, integrating material and energy balances, reaction characteristics, heat transfer and operating parameters. These models help establish process requirements, assess energy consumption, understand the influence of operating conditions and evaluate overall system performance.',
            'We use process modelling alongside CFD analysis to connect local combustion phenomena with equipment-level and plant-level performance. This enables systematic evaluation of operating strategies, process modifications, fuel alternatives and design changes, helping identify opportunities for improved energy efficiency, productivity and operational reliability.',
          ],
        },
      ] },
      { kind: 'list', title: 'Engineering Challenges We Address', intro: 'Our combustion engineering and modelling capabilities can help investigate and address:', cols: 2, items: [
        'Combustion efficiency, fuel utilisation and incomplete combustion.',
        'Flame characteristics, stability, shape and heat release distribution.',
        'Fuel-air mixing, air distribution and combustion intensity.',
        'Temperature distribution, localised hot spots and thermal loading.',
        'Formation and control of combustion emissions, including NOx and CO.',
        'Influence of fuel composition, operating conditions and process parameters on combustion performance.',
        'Flow, combustion and heat transfer interactions within industrial equipment.',
        'Equipment performance limitations, design deficiencies and operational bottlenecks.',
        'Burner configuration, combustion chamber geometry and overall equipment design optimisation.',
        'Process performance, energy consumption and operating efficiency.',
      ] },
      { kind: 'list', title: 'Application Areas', intro: 'Our combustion engineering and modelling capabilities find applications across process and allied industries, including:', items: [
        ['Industrial Furnaces and Kilns', 'Cement kilns, lime kilns, reheating furnaces, rotary kilns and other high-temperature processing systems.'],
        ['Boilers and Steam Generation', 'Industrial boilers, burners, combustion chambers and associated heat transfer systems.'],
        ['Calcination and Thermal Processing', 'Calciners, alumina processing equipment and other mineral processing systems.'],
        ['Process Reactors', 'Carbon black reactors, thermal cracking systems, combustion-based reactors and other high-temperature reaction systems.'],
        ['Flue Gas and Waste Gas Treatment', 'Thermal oxidisers, incinerators and flare systems.'],
        ['Industrial Heating Systems', 'Fuel combustion systems, process heaters and associated thermal equipment.'],
      ] },
      { kind: 'callout', title: 'An Integrated Engineering Approach', paras: [
        'Combustion performance is understood and optimised by considering the flame, the burner, the equipment design and the overall process conditions together, because it is shaped by the interaction between combustion phenomena, equipment design and process conditions.',
        'At FluiDimensions, we bring these perspectives together, combining CFD-based analysis, process engineering and equipment design to address challenges across the complete combustion system, from understanding the underlying phenomena to developing practical design and operational improvements.',
      ] },
    ],
  },

  // 5 ---------------------------------------------------------------------------------------------------
  {
    id: 'heat-mass',
    short: 'Heat & Mass Transfer',
    icon: 'ion:thermometer-outline',
    title: 'Heat and Mass Transfer',
    subtitle: 'Understanding how heat and material move through equipment and processes',
    blocks: [
      { kind: 'h', title: 'What we do' },
      { kind: 'p', paras: ['We model heat and mass transfer together with fluid flow, chemical reactions and equipment geometry. Our work includes fluid–thermal coupling and phase-wise temperature distributions, interphase and gas-liquid mass transfer, dissolution and evaporation, and radiative heat transfer in high-temperature systems.'] },
      { kind: 'list', title: 'Engineering challenges we address', items: [
        'Heat and mass transfer limitations in equipment and in multiphase reactors',
        'Temperature distribution, localised hot spots and thermal loading',
        'Interfacial area and interphase momentum, heat and mass transfer',
        'Thermal stresses arising from temperature gradients and thermal cycling',
      ] },
      { kind: 'p', title: 'Typical applications', paras: ['Heat exchangers, industrial furnaces, kilns, boilers, calciners, reactors, spray dryers, process heaters and other thermally loaded equipment.'] },
    ],
  },

  // 6 ---------------------------------------------------------------------------------------------------
  {
    id: 'mixing-reactors',
    short: 'Mixing & Reactors',
    icon: 'ion:sync-outline',
    title: 'Mixing and Multiphase Reactors',
    subtitle: 'Understanding mixing, dispersion and reactor performance',
    blocks: [
      { kind: 'h', title: 'What we do' },
      { kind: 'p', paras: ['We investigate mixing, dispersion, suspension, residence time distribution and reactor hydrodynamics, and connect them with reaction performance, scale-up and equipment geometry. Our reactor engineering work draws on the multiphase flow modelling, process and equipment design and process modelling capabilities described above.'] },
      { kind: 'list', title: 'Engineering challenges we address', items: [
        'Mixing, dispersion, segregation and phase separation',
        'Particle suspension, fluidisation, settling and transport',
        'Residence time distribution and reactor hydrodynamics',
        'Reaction performance, conversion, selectivity and product quality',
        'Scale-up challenges and the influence of equipment geometry on performance',
      ] },
      { kind: 'p', title: 'Typical applications', paras: ['Bubble columns, stirred tank reactors, airlift reactors, fluidised beds, slurry reactors, crystallisers, agitated vessels, homogenisation tanks, dispersers and other mixing systems.'] },
    ],
  },

  // 7 ---------------------------------------------------------------------------------------------------
  {
    id: 'other',
    short: 'Other Applications',
    icon: 'ion:git-merge-outline',
    title: 'Other Specialised Engineering Applications',
    subtitle: 'Applying simulation wherever interacting physical phenomena shape performance',
    blocks: [
      { kind: 'h', title: 'What we do' },
      { kind: 'p', paras: ['Beyond the core areas above, we apply simulation to specialised problems across energy, aerospace, automotive, environmental and consumer-goods applications, bringing together the relevant physical models for each application.'] },
      { kind: 'list', title: 'Engineering challenges we address', items: [
        'Conjugate heat transfer involving fluid flow and heat conduction in solids',
        'Fluid-structure interaction and thermal-structural analysis',
        'Combustion involving flow, chemical reactions and heat transfer',
        'Multiphase flow involving heat and mass transfer',
        'Coupled equipment and process performance analysis',
      ] },
      { kind: 'list', title: 'Typical applications', items: [
        'Aerospace: fuel injection, atomisation, rocket propellant management and aircraft icing and droplet interactions.',
        'Automotive: internal combustion engine fuel sprays, urea injection (SCR) after-treatment and oil-spray cooling for electric motors.',
        'Energy and power: nuclear reactor two-phase cooling, thermal power plants and boilers, and renewable and hydrogen systems.',
        'Environmental and civil engineering: sediment transport in rivers, coastal wave mechanics, ship hull hydrodynamics and wastewater treatment aeration.',
        'Consumer goods, food and pharmaceuticals: emulsion and foam stability, tablet coating, powder mixing and aerosol packaging.',
      ] },
    ],
  },
];

// ---------------------------------------------------------------------------------------------------------
// MACHINE LEARNING & DATA INTELLIGENCE
// ---------------------------------------------------------------------------------------------------------
export const mlDoc = {
  lead: 'Transforming Process Data into Engineering Insights. Enabling Smarter Decisions. Driving Intelligent Operations.',
  sections: [
    {
      id: 'introduction', short: 'Introduction', title: '1. Introduction', icon: 'ion:information-circle-outline',
      blocks: [
        { kind: 'p', paras: [
          'Machine Learning and Data Intelligence are creating new opportunities to understand complex engineering systems, improve process performance and support better operational decisions. By applying data-driven modelling, statistical learning and artificial intelligence techniques to process and equipment data, it is possible to identify complex relationships, predict system behaviour, detect abnormal conditions and optimise operating performance.',
          'At FluiDimensions, we focus on the application of machine learning and data intelligence to engineering and process-industry challenges. We combine chemical engineering knowledge, process understanding, mathematical modelling, numerical simulation and machine learning to develop solutions that go beyond conventional data analysis.',
          'Our approach integrates engineering fundamentals with process data and advanced analytical techniques to develop predictive models, intelligent monitoring systems, optimisation solutions and customised software. The objective is to transform process data into meaningful engineering insights and practical improvements in process and equipment performance.',
        ] },
      ],
    },
    {
      id: 'capabilities', short: 'Integrated capabilities', title: '2. Integrated Capabilities', icon: 'ion:stats-chart-outline',
      blocks: [
        { kind: 'cards', numbered: '2.', items: [
          {
            title: '2.1 Data-Driven Modelling and Predictive Analytics',
            short: 'Predictive Analytics',
            lead: 'Developing data-driven models to understand complex relationships between process variables, operating conditions and equipment performance.',
            paras: ['Machine learning techniques can identify patterns and nonlinear relationships that may be difficult to capture through conventional analytical methods. These models can be used to predict process behaviour, equipment performance, product characteristics and critical operating parameters.'],
            intro: 'Our capabilities include:',
            items: [
              'Data-driven modelling of complex engineering and process systems.',
              'Predictive modelling of process and equipment performance.',
              'Development of engineering correlations from process and simulation data.',
              'Modelling nonlinear relationships between operating variables and process outcomes.',
              'Prediction of product quality and critical process parameters.',
              'Development of surrogate models for computationally intensive engineering simulations.',
            ],
          },
          {
            title: '2.2 Process Optimisation and Intelligent Operations',
            short: 'Process Optimisation',
            lead: 'Applying machine learning, mathematical modelling and optimisation techniques to improve process performance and identify better operating strategies.',
            paras: ['Process data, combined with engineering understanding, can be used to identify optimum operating conditions while accounting for process constraints, equipment limitations and competing performance objectives.'],
            intro: 'Our capabilities include:',
            items: [
              'Optimisation of process operating conditions and parameters.',
              'Improvement of energy efficiency, fuel utilisation and throughput.',
              'Optimisation of reaction conditions and process conversion.',
              'Multi-objective optimisation involving productivity, product quality, energy consumption and emissions.',
              'Identification of suitable operating windows and process constraints.',
              'Evaluation of alternative operating strategies and process modifications.',
            ],
          },
          {
            title: '2.3 Predictive Maintenance and Equipment Performance Monitoring',
            short: 'Predictive Maintenance',
            lead: 'Using process and equipment data to monitor performance, identify deterioration and anticipate potential operating problems.',
            paras: ['Data-driven models can help establish normal equipment behaviour, detect changes in performance and identify conditions associated with developing faults or degradation. These insights can support maintenance planning and improve equipment reliability.'],
            intro: 'Our capabilities include:',
            items: [
              'Monitoring and assessment of equipment performance.',
              'Identification of abnormal equipment behaviour and performance deterioration.',
              'Data-driven analysis of equipment operating trends.',
              'Identification of operating conditions associated with potential equipment problems.',
              'Predictive assessment of equipment degradation, where suitable historical data is available.',
              'Performance analysis of process equipment and operating systems.',
            ],
          },
          {
            title: '2.4 Anomaly Detection and Process Fault Diagnosis',
            short: 'Anomaly Detection',
            lead: 'Identifying unusual process behaviour, detecting deviations from normal operating conditions and supporting the investigation of process disturbances.',
            paras: ['Machine learning and statistical techniques can identify patterns and relationships across multiple process variables, helping detect abnormal conditions that may not be apparent from individual measurements or conventional monitoring methods.'],
            intro: 'Our capabilities include:',
            items: [
              'Detection of abnormal process conditions and operating deviations.',
              'Identification of unusual patterns in process data.',
              'Monitoring of changes in process behaviour and performance.',
              'Analysis of relationships between process variables during abnormal operation.',
              'Identification and investigation of potential process faults.',
              'Support for root-cause investigation and process troubleshooting.',
            ],
          },
          {
            title: '2.5 Process Modelling, Hybrid Modelling and Digital Twins',
            short: 'Hybrid Models & Digital Twins',
            lead: 'Integrating engineering fundamentals, mathematical models, numerical simulations and process data to develop predictive models of complex engineering systems.',
            paras: ['Data-driven models can complement conventional process models and computational simulations. By combining physical understanding with information extracted from process data, hybrid models can provide improved predictive capabilities while retaining a connection to the underlying engineering principles.'],
            intro: 'Our capabilities include:',
            items: [
              'Development of data-driven, physics-based and hybrid models.',
              'Integration of process data with fundamental engineering models.',
              'Physics-informed machine learning approaches.',
              'Development of reduced-order and surrogate models based on detailed numerical simulations.',
              'Integration of CFD and process simulation results with machine learning.',
              'Development of engineering models and digital twins for process performance prediction, analysis and optimisation.',
            ],
          },
          {
            title: '2.6 Industrial Data Analytics, Soft Sensors and Intelligent Process Monitoring',
            short: 'Soft Sensors & Monitoring',
            lead: 'Developing integrated analytical solutions to extract meaningful information from industrial process data, monitor performance and support better operating decisions.',
            paras: ['Soft sensors use data-driven models to estimate process variables and parameters that may be difficult, expensive or impractical to measure directly. Golden batch analysis and golden reference period assessment provide systematic ways to establish performance benchmarks and compare actual operations against desirable operating conditions.'],
            intro: 'Our capabilities include:',
            items: [
              ['Soft Sensors', 'Development of data-driven models to estimate critical process variables and parameters from available measurements.'],
              ['Golden Batch Analysis', 'Identification and analysis of high-performing batches to establish benchmarks and evaluate batch-to-batch performance.'],
              ['Golden Reference Period', 'Identification of representative high-performance operating periods to establish reference conditions for ongoing process performance assessment.'],
              ['Process Data Analytics', 'Analysis of historical and operational data to identify trends, correlations, patterns and performance deviations.'],
              ['Intelligent Process Monitoring', 'Integration of process measurements, analytical models and machine learning to monitor process behaviour and identify improvement opportunities.'],
              ['Integrated Dashboards', 'Development of dashboards combining process data, analytical results, ML predictions, performance indicators and operational insights.'],
              ['Operator Advisory and Control Actions', 'Generation of actionable recommendations to support operating decisions and process improvement.'],
            ],
          },
        ] },
      ],
    },
    {
      id: 'expertise', short: 'ML & modelling expertise', title: '3. Machine Learning and Modelling Expertise', icon: 'ion:hardware-chip-outline',
      blocks: [
        { kind: 'p', paras: ['Our approach draws on a range of machine learning, statistical modelling and optimisation techniques. The selection of methods depends on the engineering problem, available data, underlying physical processes and intended application.'] },
        { kind: 'groups', groups: [
          { t: 'Regression and Predictive Modelling', items: ['Linear and nonlinear regression.', 'Multivariable statistical modelling.', 'Predictive modelling of process and equipment performance.'] },
          { t: 'Artificial Intelligence and Machine Learning', items: ['Artificial Neural Networks (ANN).', 'Deep Learning.', 'Support Vector Machines (SVM).', 'Decision Trees and Ensemble Learning.', 'Random Forest and Gradient Boosting methods.'] },
          { t: 'Unsupervised Learning and Pattern Recognition', items: ['Clustering and classification.', 'Dimensionality reduction.', 'Pattern recognition and data exploration.'] },
          { t: 'Process and Time-Series Modelling', items: ['Time-series analysis and forecasting.', 'Statistical process modelling.', 'Anomaly detection and fault identification.'] },
          { t: 'Hybrid and Physics-Based Modelling', items: ['Integration of physical models and data-driven methods.', 'Physics-informed and hybrid modelling.', 'Reduced-order and surrogate modelling.'] },
          { t: 'Optimisation Techniques', items: ['Mathematical optimisation.', 'Evolutionary and population-based optimisation algorithms.', 'Single-objective and multi-objective optimisation.'] },
        ] },
      ],
    },
    {
      id: 'software', short: 'Custom software', title: '4. Custom Software Development and Integration', icon: 'ion:code-slash-outline',
      blocks: [
        { kind: 'p', paras: [
          'At FluiDimensions, we develop customised software solutions that bring together process data, engineering analytics, machine learning models and operational intelligence.',
          'Our software development approach focuses on translating engineering methodologies and analytical capabilities into practical tools that can be integrated into industrial workflows and used by process engineers and plant operators.',
        ] },
        { kind: 'list', title: 'Our software capabilities include:', items: [
          'Development and deployment of soft-sensor applications.',
          'Golden batch analysis and performance benchmarking.',
          'Golden reference period identification and assessment.',
          'Process data analytics and performance monitoring.',
          'Integration of machine learning models with process data.',
          'Interactive dashboards combining analytics, predictions and performance indicators.',
          'Generation and presentation of operator recommendations and control actions.',
          'Integration of analytical applications with industrial data systems and, as appropriate, plant control infrastructure.',
        ] },
        { kind: 'p', paras: ['These solutions provide a foundation for progressively introducing data-driven intelligence into industrial operations.'] },
      ],
    },
    {
      id: 'adoption', short: 'Progressive adoption', title: '5. Progressive AI/ML Adoption and Intelligent Process Automation', icon: 'ion:trending-up-outline',
      blocks: [
        { kind: 'p', paras: [
          'At FluiDimensions, we believe that the adoption of AI and machine learning in process industries must be progressive, systematic and supported by demonstrated performance.',
          'Industrial processes cannot be entrusted to automated intelligence overnight. Confidence in predictive models and recommended actions must be established through systematic validation under actual operating conditions.',
          'Our approach follows a structured progression, allowing clients to evaluate the technology, gain confidence in its performance and gradually move towards increasing levels of automation.',
        ] },
        { kind: 'stages', items: [
          ['Stage 1 — Offline Analysis and Model Development', 'The process begins with analysis of historical process data, identification of operating patterns, development of soft sensors, establishment of golden batches and reference periods, and development and validation of predictive models.'],
          ['Stage 2 — Operator Advisory Mode', 'The developed models are deployed in an advisory mode, providing recommendations and guidance to plant operators. Existing operating procedures and control systems remain in place, with operators retaining responsibility for operating decisions.'],
          ['Stage 3 — Parallel Performance Validation', 'AI/ML models operate in parallel with actual plant operations. Their predictions and recommendations are evaluated against actual operating decisions and process outcomes. This allows clients to assess the reliability, consistency and potential benefits of the AI/ML approach over an extended period.'],
          ['Stage 4 — Supervised and Assisted Automation', 'Once sufficient confidence has been established, the system can progressively advance towards supervised control actions and assisted automation. Control actions are introduced with appropriate operator oversight, operating constraints and safety safeguards.'],
          ['Stage 5 — Autonomous Process Optimisation', 'The ultimate objective is to achieve autonomous process optimisation, where validated AI/ML models can make and implement appropriate control decisions within defined operating limits, safety requirements and control-system safeguards.'],
        ] },
        { kind: 'p', paras: ['This stepwise approach enables industries to move from offline analysis to operator-assisted decision-making and, ultimately, intelligent process automation—building confidence through demonstrated performance at every stage.'] },
      ],
    },
    {
      id: 'challenges', short: 'Challenges addressed', title: '6. Engineering Challenges Addressed', icon: 'ion:alert-circle-outline',
      blocks: [
        { kind: 'list', intro: 'We apply machine learning and data intelligence to a range of engineering and process-industry challenges, including:', cols: 2, items: [
          'Understanding complex nonlinear relationships between process variables.',
          'Predicting process performance and product quality.',
          'Improving energy efficiency, productivity and resource utilisation.',
          'Identifying optimum operating conditions and process parameters.',
          'Estimating difficult-to-measure process variables using soft sensors.',
          'Establishing performance benchmarks and identifying deviations from high-performing operations.',
          'Detecting abnormal process behaviour and operating deviations.',
          'Diagnosing process disturbances and investigating performance deterioration.',
          'Monitoring equipment performance and anticipating potential problems.',
          'Developing predictive models where conventional analytical models are difficult to establish.',
          'Reducing computational effort through surrogate and reduced-order models.',
          'Integrating process data with engineering fundamentals and numerical simulations.',
          'Translating analytical insights into practical operating recommendations and control actions.',
        ] },
      ],
    },
    {
      id: 'applications', short: 'Application areas', title: '7. Application Areas', icon: 'ion:apps-outline',
      blocks: [
        { kind: 'list', intro: 'Our machine learning and data intelligence capabilities are applicable across a range of process industries and engineering systems, including:', items: [
          ['Chemical and Petrochemical Industries', 'Process performance prediction, reaction optimisation, equipment monitoring and process troubleshooting.'],
          ['Pharmaceutical and Biotechnology', 'Process parameter optimisation, product quality prediction and batch performance analysis.'],
          ['Cement and Mineral Processing', 'Energy optimisation, process performance monitoring, equipment analysis and operating condition optimisation.'],
          ['Metals and Metallurgical Industries', 'Thermal process optimisation, process monitoring and prediction of operating performance.'],
          ['Oil and Gas', 'Process performance modelling, equipment monitoring and optimisation of operating conditions.'],
          ['Food and Beverage', 'Process optimisation, product quality prediction and performance monitoring.'],
          ['Energy and Utilities', 'Energy efficiency, equipment performance analysis and operating optimisation.'],
        ] },
      ],
    },
    {
      id: 'approach', short: 'Integrated approach', title: '8. An Integrated Engineering Approach', icon: 'ion:git-network-outline',
      blocks: [
        { kind: 'callout', paras: [
          'At FluiDimensions, machine learning is not treated as an isolated data analysis activity. We believe that meaningful engineering insights emerge when process data is interpreted in the context of the underlying physical and chemical phenomena.',
          'We combine chemical engineering, process understanding, mathematical modelling, numerical simulation, machine learning and customised software development to create integrated solutions for industrial applications.',
          'Our approach connects engineering fundamentals with actual operating data, enabling us to move from understanding process behaviour to developing predictive models, identifying improvement opportunities, supporting better decisions and progressively advancing towards intelligent process automation.',
        ], tagline: 'From process data to engineering insights. From insights to intelligent decisions. From intelligent decisions to autonomous operations.' },
      ],
    },
  ],
};

// ---------------------------------------------------------------------------------------------------------
// SOFTWARE & AUTOMATION
// ---------------------------------------------------------------------------------------------------------
export const softwareDoc = {
  lead: 'Custom Engineering Applications. Automated Simulation Workflows. Integrated Engineering Solutions.',
  sections: [
    {
      id: 'introduction', short: 'Introduction', title: 'Introduction', icon: 'ion:information-circle-outline',
      blocks: [
        { kind: 'p', paras: [
          'Software and automation are increasingly important in modern engineering, enabling complex analyses, simulations and operational processes to be performed more efficiently, consistently and reliably.',
          'At FluiDimensions, we develop customised engineering software, automated simulation workflows and integrated applications that combine engineering expertise with computational methods and software technologies.',
          'Our capabilities extend from automating complex CFD simulations and developing specialised engineering codes to building machine learning applications, integrating engineering software and developing digital twins. We focus on converting engineering methodologies, technical expertise and computational workflows into practical, user-friendly and efficient software solutions.',
          'By combining our experience in chemical engineering, CFD, process modelling, machine learning and software development, we create applications that simplify complex engineering tasks, improve workflow efficiency and support better engineering and operational decisions.',
        ] },
      ],
    },
    {
      id: 'capabilities', short: 'Integrated capabilities', title: 'Integrated Capabilities', icon: 'ion:code-slash-outline',
      blocks: [
        { kind: 'cards', numbered: '2.', items: [
          {
            title: 'Automated Engineering Simulation Workflows',
            short: 'Simulation Automation',
            lead: 'Developing customised and automated workflows for complex engineering simulations, incorporating engineering knowledge and modelling expertise into repeatable, user-friendly applications.',
            paras: [
              'Commercial simulation software offers great flexibility, and that flexibility means users work across multiple interfaces and configure numerous modelling parameters. Automation makes these workflows faster and more reliable, particularly when users have limited experience or when complex setup decisions are involved.',
              'At FluiDimensions, we develop application-specific automation workflows that simplify these processes while incorporating our engineering experience in model development, meshing, solver configuration and post-processing.',
            ],
            intro: 'Our capabilities include:',
            items: [
              'Automation of complete CFD simulation workflows, from geometry preparation and mesh generation to simulation, post-processing and reporting.',
              'Development of customised graphical user interfaces for application-specific simulation workflows.',
              'Simplified input interfaces that allow users to provide relevant geometry, operating conditions and process parameters through a single application interface.',
              'Automated selection and configuration of physics models, boundary conditions and solver settings.',
              'Incorporation of engineering knowledge and appropriate modelling methodologies into automated workflows.',
              'Application-specific meshing strategies and quality assessment.',
              'Automated solver execution, convergence monitoring and solution processing.',
              'Automated generation of key graphs, images, performance indicators and technical reports.',
            ],
            after: [
              { intro: 'We have developed automated simulation workflows for applications including:', items: ['Stirred tank reactors.', 'Cyclone separators.', 'Two-phase separators used in the oil and gas industry.'] },
            ],
            closing: [
              'Our automation experience includes integration with commercial CFD platforms such as ANSYS and STAR-CCM+, as well as GUI-based automation of OpenFOAM workflows.',
              'The objective is to encapsulate engineering expertise into structured workflows that make advanced simulation more accessible, consistent and efficient, going beyond the automation of individual simulation steps.',
            ],
          },
          {
            title: 'Custom Engineering Software and Application Development',
            short: 'Custom Software',
            lead: 'Developing specialised software applications and engineering codes to address specific design, analysis and simulation requirements.',
            paras: [
              'Many engineering problems are served best by specialised engineering applications, customised calculation procedures or dedicated simulation codes, and these can offer a more suitable solution than standard commercial software.',
              'With expertise in Python and Java programming, we develop customised engineering software that translates engineering methodologies and computational procedures into practical applications.',
            ],
            intro: 'Our capabilities include:',
            items: [
              'Development of customised engineering software and application-specific tools.',
              'Development of reactor design and simulation codes using Python.',
              'Implementation of specialised engineering calculations and numerical methods.',
              'Development of graphical user interfaces for engineering applications.',
              'Automation of design, analysis and simulation procedures.',
              'Integration of customised applications with commercial engineering software.',
              'Development of specialised tools for equipment design, process analysis and performance evaluation.',
            ],
            closing: ['Our approach combines engineering understanding with software development to create applications tailored to specific technical requirements, complementing generic software functionality.'],
          },
          {
            title: 'Machine Learning Application Development',
            short: 'ML Applications',
            lead: 'Transforming machine learning models and analytical methodologies into interactive applications that can be used by engineers and process operators.',
            paras: [
              'Developing an ML model is one part of an industrial solution. The model is then deployed through an accessible interface, connected to relevant data and integrated into the user’s workflow.',
              'At FluiDimensions, we develop customised applications that bring machine learning models, data analytics and engineering calculations together in user-friendly environments.',
            ],
            intro: 'Our capabilities include:',
            items: [
              'Development of graphical user interfaces for machine learning applications.',
              'Deployment of predictive models through interactive software applications.',
              'Development of Streamlit-based applications for engineering and process-industry use.',
              'Integration of machine learning models with data processing and analytical workflows.',
              'Development of interfaces for model inputs, predictions, performance indicators and recommendations.',
              'Integration of soft sensors, process analytics and optimisation models into application workflows.',
              'Development of customised applications for specific equipment, processes and engineering problems.',
            ],
            closing: ['These applications help bridge the gap between model development and practical industrial use, enabling engineers and operators to access and use analytical capabilities directly, with the programming environment working quietly in the background.'],
          },
          {
            title: 'Industrial Data Integration and Process Automation',
            short: 'Data Integration',
            lead: 'Developing software solutions that connect engineering applications and machine learning systems with industrial data infrastructure and process control environments.',
            paras: [
              'Industrial intelligence solutions work best within the existing plant environment. Machine learning models and analytical dashboards become significantly more useful when they can access relevant process data and communicate with established plant information and control systems.',
              'At FluiDimensions, we are developing capabilities to integrate customised engineering and ML applications with industrial data systems, enabling information to flow between process data sources, analytical applications and operational environments.',
            ],
            intro: 'Our capabilities and development focus include:',
            items: [
              'Integration of machine learning applications and dashboards with plant databases.',
              'Connectivity with Distributed Control Systems (DCS) and Supervisory Control and Data Acquisition (SCADA) environments.',
              'Data acquisition, processing and exchange between industrial systems and analytical applications.',
              'Integration of process measurements with soft sensors, predictive models and performance analytics.',
              'Development of interfaces for presenting analytical results and operational recommendations.',
              'Integration of application outputs with industrial information and control infrastructure.',
              'Development towards supervised control actions and progressively automated operations.',
            ],
            closing: ['Our objective is to develop integrated solutions that connect process data, engineering intelligence and industrial operations, so that analytical applications work as part of the plant environment.'],
          },
          {
            title: 'Digital Twins and Engineering Software Integration',
            short: 'Digital Twins',
            lead: 'Integrating engineering models, numerical simulations, process models and operational data to develop comprehensive digital representations of equipment and processes.',
            paras: [
              'Engineering systems are governed by interconnected physical, chemical and operational phenomena. Understanding their behaviour often requires combining different modelling approaches and computational tools.',
              'At FluiDimensions, we develop integrated modelling environments that bring together CFD simulations, process models, data-driven models and specialised engineering software.',
            ],
            intro: 'Our capabilities include:',
            items: [
              'Integration of CFD simulation results with process models and engineering calculations.',
              'Integration of process simulation software, including gPROMS, with other engineering applications.',
              'Development of digital twins combining equipment-level and process-level models.',
              'Integration of data-driven and machine learning models with fundamental engineering models.',
              'Development of interfaces for exchanging information between different engineering software platforms.',
              'Integration of simulation outputs, process parameters and operational data.',
              'Development of specialised applications for engineering analysis, performance prediction and optimisation.',
            ],
            closing: [
              'We also have experience working with molecular modelling software, including Siemens CULGI, and developing customised applications for specific molecular modelling platforms.',
              'Our approach focuses on integrating the relevant engineering models and computational capabilities to create useful digital representations of real engineering systems.',
            ],
          },
          {
            title: 'Advanced Software Technologies and Application Integration',
            short: 'Software Technologies',
            lead: 'Applying modern programming frameworks, software architectures and computational technologies to develop customised engineering and industrial applications.',
            paras: ['Our software development expertise spans scientific computing, backend development, application frameworks, machine learning technologies and emerging AI tools.'],
            intro: 'Our technology expertise includes:',
            groups: [
              { t: 'Scientific Computing and Machine Learning', items: ['Python.', 'NumPy and Pandas.', 'Scikit-learn.', 'TensorFlow and PyTorch.', 'XGBoost.'] },
              { t: 'Process Control and Automation Technologies', items: ['DCS and SCADA environments.', 'MATLAB and Simulink.', 'Industrial automation platforms.'] },
              { t: 'Backend and Application Development', items: ['Python-based application development.', 'FastAPI, Flask and Django.', 'Java programming.', 'Application programming interfaces (APIs).', 'Database and software integration.'] },
              { t: 'Generative AI and Agentic AI Technologies', items: ['OpenAI APIs.', 'LangChain and LangGraph.', 'LlamaIndex.', 'Hugging Face.', 'Vector databases and related technologies, including ChromaDB and FAISS.'] },
            ],
            closing: ['These technologies provide a foundation for developing specialised applications, integrating software platforms, automating workflows and extending engineering solutions with advanced computational capabilities.'],
          },
        ] },
      ],
    },
    {
      id: 'challenges', short: 'Challenges addressed', title: 'Engineering Challenges Addressed', icon: 'ion:alert-circle-outline',
      blocks: [
        { kind: 'list', intro: 'Our software and automation capabilities address a range of engineering and operational challenges, including:', cols: 2, items: [
          'Reducing the time and effort required to perform complex engineering simulations.',
          'Simplifying simulation setup and reducing dependence on repetitive manual operations.',
          'Improving consistency and repeatability of simulation workflows.',
          'Incorporating engineering expertise into automated modelling and analysis procedures.',
          'Developing specialised software where standard commercial applications leave engineering requirements only partly addressed.',
          'Making advanced engineering calculations and machine learning models accessible through user-friendly interfaces.',
          'Integrating different engineering software platforms and computational models.',
          'Connecting analytical applications with industrial databases and plant information systems.',
          'Enabling integration of machine learning applications with DCS and SCADA environments.',
          'Developing integrated digital representations of equipment and processes.',
          'Supporting progressive automation of engineering workflows and industrial operations.',
        ] },
      ],
    },
    {
      id: 'applications', short: 'Application areas', title: 'Application Areas', icon: 'ion:apps-outline',
      blocks: [
        { kind: 'groups', intro: 'Our software development and automation capabilities can be applied across a broad range of engineering disciplines and industrial sectors, including:', groups: [
          { t: 'Process and Chemical Engineering', items: ['Reactor design and simulation applications.', 'Process equipment design and analysis.', 'Process modelling and performance assessment.', 'Automated engineering calculations and workflows.'] },
          { t: 'CFD and Engineering Simulation', items: ['Automated CFD workflows.', 'Application-specific simulation interfaces.', 'Automated meshing, solver configuration and post-processing.', 'Simulation-based design and performance evaluation.'] },
          { t: 'Industrial Process Equipment', items: ['Stirred tank reactors and mixing systems.', 'Cyclone separators.', 'Gas-liquid and two-phase separators.', 'Specialised process equipment and reactor systems.'] },
          { t: 'Industrial Data and Automation', items: ['Process data integration.', 'Machine learning application deployment.', 'Intelligent process monitoring and dashboards.', 'Integration with plant databases and control systems.'] },
          { t: 'Molecular and Advanced Engineering Modelling', items: ['Specialised molecular modelling applications.', 'Integration of molecular modelling platforms with customised software.', 'Engineering applications involving advanced computational models.'] },
        ] },
      ],
    },
    {
      id: 'approach', short: 'Integrated approach', title: 'An Integrated Engineering and Software Development Approach', icon: 'ion:git-network-outline',
      blocks: [
        { kind: 'callout', paras: [
          'At FluiDimensions, software development and automation are closely connected with our core engineering capabilities.',
          'We approach software development as an engineering activity. Our solutions are developed around an understanding of the engineering problem, the underlying physical and chemical processes, the modelling requirements and the intended application.',
          'By combining engineering expertise, numerical simulation, process modelling, machine learning and software development, we create customised applications that simplify complex workflows, integrate computational capabilities and support practical engineering and operational requirements.',
          'Whether it involves automating a CFD simulation, developing a specialised reactor design application, deploying a machine learning model or integrating engineering software with industrial systems, our objective is to convert engineering knowledge into effective software solutions.',
        ], tagline: 'From engineering expertise to customised applications. From complex workflows to automation. From independent tools to integrated engineering solutions.' },
      ],
    },
  ],
};
