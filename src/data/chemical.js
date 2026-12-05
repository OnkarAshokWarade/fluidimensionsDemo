// Chemical process industry page copy, as supplied by the client (Chemical Process Industry.docx). Keep the wording verbatim.
// Each tab: intro paragraphs, a left box and either a "How we can help" block or a right box, an optional full-width
// deliverables box, closing paragraphs and links to related services.

export const chemicalHero = {
  h1: 'Engineering Solutions for the Chemical Process Industry',
  lead: 'Engineering Better Processes. Driving Performance.',
};

export const chemicalOverview = [
  'Chemical process industries face complex engineering challenges involving molecules, materials, process chemistry, fluid flow, heat and mass transfer, reactions, equipment performance and operating conditions. Whether developing a new product, designing a process, scaling up production or improving an existing plant, understanding these interactions is essential to achieving reliable, efficient and consistent performance.',
  'At FluiDimensions, we combine chemical engineering knowledge, process understanding, equipment engineering, mathematical modelling, advanced simulation and digital technologies to solve challenging problems across the chemical process industry.',
  'Our work spans bulk chemicals, specialty chemicals, petrochemicals and process manufacturing. We help organisations develop new ideas, engineer processes and equipment, investigate performance limitations, reduce losses and costs, and make better engineering and operational decisions.',
  "Our approach is simple: understand the underlying engineering problem, identify the right combination of methods and deliver practical solutions that address the customer's needs.",
];

export const chemicalHelpHeading = 'What We Can Help You Achieve';

// Where a related-service name has a page on this site it links there; otherwise it is shown as plain text.
export const chemicalLinks = {
  'Chemical Engineering and Process Consulting': '/chemical-engineering-process-consulting/',
  'Equipment Engineering and Design': '/engineering-design/',
  'Multiphase Flow and Reactor Engineering': '/engineering-simulation/',
  'Heat and Mass Transfer': '/engineering-simulation/',
  'Combustion Engineering, Modelling and Equipment Design': '/engineering-simulation/',
  'FEA and Structural Simulation': '/engineering-simulation/',
  'Machine Learning and Data Intelligence': '/machine-learning-data-intelligence/',
  'Software Development and Engineering Automation': '/software-automation/',
};

export const chemicalTabs = [
  {
    id: 'create',
    tab: 'Create and Develop – From Molecules to Industrial Processes',
    title: 'Create and Develop – From Molecules to Industrial Processes',
    intro: [
      'Developing a new product, material or manufacturing process involves decisions at several levels. It may begin with exploring molecular structures and material properties, progress through process development and equipment design, and eventually lead to pilot-scale evaluation and industrial production.',
      'FluiDimensions supports this development journey through engineering analysis, modelling and simulation, and practical process understanding.',
    ],
    left: { title: 'Problems we can help address', items: [
      'Exploring new molecular structures and potential material properties.',
      'Evaluating the feasibility of new products, materials and process concepts.',
      'Developing process configurations and selecting suitable operating conditions.',
      'Designing new equipment or modifying existing designs.',
      'Evaluating alternative technologies and engineering concepts.',
      'Translating laboratory and pilot-scale developments into industrial processes.',
    ] },
    how: [
      { h: 'Molecular discovery, design and materials development', p: [
        'Molecular modelling offers opportunities to investigate molecular structures, interactions and the relationship between molecular characteristics and material properties.',
        'Through our association with CULGI and our growing focus on molecular modelling, we aim to support organisations exploring molecular-level insights for material development and product innovation.',
        'Areas of interest include molecular exploration, molecular design, property prediction and the study of molecular interactions relevant to material development. This is an emerging area of capability that we intend to develop progressively.',
      ] },
      { h: 'Process and product development', p: [
        'We support the engineering evaluation of new process concepts, from initial feasibility through process development, design evaluation and scale-up.',
        'Our work can include process modelling, engineering calculations, equipment design, simulation-based assessment and evaluation of alternative configurations and operating conditions.',
      ] },
    ],
    deliver: { title: 'Potential deliverables', items: [
      'Molecular modelling studies and property evaluations.',
      'Process feasibility and proof-of-concept studies.',
      'Process models and engineering assessments.',
      'Process and equipment design recommendations.',
      'Comparative evaluation of design and technology alternatives.',
      'Prototype and pilot-scale evaluation support.',
      'Scale-up studies and industrial development recommendations.',
    ] },
    related: ['Chemical Engineering and Process Consulting', 'Molecular Modelling (emerging capability)', 'Equipment Engineering and Design'],
  },
  {
    id: 'design',
    tab: 'Design and Engineer – Processes and Equipment',
    title: 'Design and Engineer – Processes and Equipment',
    intro: [
      'The performance of a chemical process depends on the interaction between process conditions, equipment design, fluid behaviour, reactions and transport phenomena. Equipment that is poorly configured or operated outside its intended range can limit capacity, reduce efficiency and affect product quality.',
      'We apply engineering fundamentals, mathematical modelling and advanced simulation to understand these interactions and support better process and equipment design.',
    ],
    left: { title: 'Problems we can help address', items: [
      'Inadequate mixing, poor flow distribution or ineffective contacting.',
      'Reactor performance limitations and inefficient reaction conditions.',
      'Insufficient heat or mass transfer.',
      'High pressure drop and hydraulic restrictions.',
      'Poor separation performance.',
      'Suboptimal equipment geometry, internals or configuration.',
      'Uncertainty when selecting equipment designs or operating parameters.',
    ] },
    how: [
      { h: 'Process engineering and modelling', p: ['Developing and evaluating process configurations, operating conditions and equipment requirements using chemical engineering principles and mathematical models.'] },
      { h: 'Equipment engineering and design', p: ['Evaluating equipment geometry, sizing, internal configurations and design alternatives to meet process and performance requirements.'] },
      { h: 'Multiphase flow and reactor engineering', p: ['Investigating complex flow behaviour, mixing, gas–liquid, liquid–liquid and gas–solid interactions, residence time and reactor performance.'] },
      { h: 'Heat and mass transfer engineering', p: ['Understanding thermal and mass-transfer limitations and evaluating opportunities to improve equipment and process performance.'] },
      { h: 'Advanced engineering simulation', p: ['Applying CFD, multiphysics and structural simulation where appropriate to investigate complex physical behaviour and assess engineering alternatives.'] },
    ],
    deliver: { title: 'Potential deliverables', items: [
      'Process design and engineering assessments.',
      'Equipment sizing, design and configuration recommendations.',
      'Reactor and mixing performance assessments.',
      'Flow distribution and hydraulic evaluations.',
      'Heat and mass transfer assessments.',
      'Equipment design comparisons and optimisation recommendations.',
      'Simulation reports, engineering analyses and design insights.',
    ] },
    related: ['Chemical Engineering and Process Consulting', 'Multiphase Flow and Reactor Engineering', 'Heat and Mass Transfer', 'Combustion Engineering, Modelling and Equipment Design'],
  },
  {
    id: 'improve',
    tab: 'Improve Performance and Reduce Losses',
    title: 'Improve Performance and Reduce Losses',
    intro: [
      'Even well-designed processes and equipment can experience performance limitations during operation. These may result from changes in feed conditions, operating parameters, equipment behaviour, process interactions or limitations in the original design.',
      'Identifying the underlying causes is often more valuable than simply addressing the visible symptoms.',
      'FluiDimensions helps investigate process and equipment performance, identify improvement opportunities and evaluate practical engineering solutions.',
    ],
    left: { title: 'Problems we can help address', items: [
      'Low production capacity, throughput or process efficiency.',
      'Excessive energy and utility consumption.',
      'High pressure drop and hydraulic losses.',
      'Poor flow distribution and equipment underperformance.',
      'Material losses, low yield or incomplete conversion.',
      'Inefficient combustion and excessive emissions.',
      'Equipment degradation, structural concerns and reliability issues.',
      'Recurring operational problems and avoidable downtime.',
    ] },
    how: [
      { h: 'Process performance assessment', p: ['Investigating process behaviour, operating conditions and interactions between process units to identify performance limitations and improvement opportunities.'] },
      { h: 'Energy and resource efficiency', p: ['Evaluating energy consumption, utility requirements, material utilisation and process losses to identify opportunities for more efficient operation.'] },
      { h: 'Hydraulic and equipment performance', p: ['Analysing flow distribution, pressure drop, equipment restrictions and other hydraulic or design-related factors affecting performance.'] },
      { h: 'Combustion and emissions engineering', p: ['Investigating combustion behaviour, fuel and air distribution, thermal performance and factors influencing emissions.'] },
      { h: 'Equipment integrity and structural assessment', p: ['Applying engineering analysis, including FEA where appropriate, to investigate structural behaviour, stresses, deformation and potential failure mechanisms.'] },
      { h: 'Root-cause investigation', p: ['Combining process knowledge, engineering calculations, modelling and simulation to understand why equipment or processes are not performing as expected.'] },
    ],
    deliver: { title: 'Potential deliverables', items: [
      'Process and equipment performance assessments.',
      'Root-cause investigation reports.',
      'Energy and utility efficiency studies.',
      'Hydraulic and flow distribution assessments.',
      'Combustion and emissions assessments.',
      'Equipment integrity and structural analysis.',
      'Design modifications and improvement recommendations.',
      'Evaluation of alternative operating conditions.',
      'Engineering recommendations to improve capacity, efficiency and reliability.',
    ] },
    related: ['Chemical Engineering and Process Consulting', 'Multiphase Flow and Reactor Engineering', 'Heat and Mass Transfer', 'Combustion Engineering, Modelling and Equipment Design', 'FEA and Structural Simulation'],
  },
  {
    id: 'quality',
    tab: 'Improve Quality, Consistency and Operational Intelligence',
    title: 'Improve Quality, Consistency and Operational Intelligence',
    intro: [
      'Consistent product quality depends on maintaining suitable process conditions and controlling the factors that influence process behaviour. Variations in raw materials, operating parameters, equipment performance and process control can affect product characteristics, yield and production consistency.',
      'We help organisations understand these influences and use engineering models and process data to improve process visibility, anticipate deviations and support better decisions.',
    ],
    left: { title: 'Problems we can help address', items: [
      'Batch-to-batch variation and inconsistent product quality.',
      'Process instability and fluctuations in operating conditions.',
      'Difficulty identifying the causes of process deviations.',
      'Limited visibility into process performance.',
      'Difficulty identifying suitable operating windows.',
      'Challenges in transferring processes across equipment sizes or production sites.',
      'Delayed responses to changing process conditions.',
      'Limited ability to predict process performance under alternative operating scenarios.',
    ] },
    how: [
      { h: 'Process modelling and sensitivity analysis', p: ['Evaluating how changes in process parameters influence process performance and product quality, and identifying suitable operating ranges.'] },
      { h: 'Process monitoring and data intelligence', p: ['Applying data analysis and machine learning to identify trends, detect deviations and extract useful information from process data.'] },
      { h: 'Predictive modelling', p: ['Developing data-driven or physics-based predictive models to estimate process performance and support operational decisions.'] },
      { h: 'Instrumentation and control assessment', p: ['Evaluating process variables, measurement requirements and control strategies that contribute to stable and consistent operation.'] },
      { h: 'Reduced-order modelling and decision support', p: ['Developing faster predictive models and practical software applications that allow users to evaluate operating conditions and production alternatives.'] },
    ],
    deliver: { title: 'Potential deliverables', items: [
      'Process sensitivity and operating-window studies.',
      'Process variability and stability assessments.',
      'Predictive models for process performance and quality-related parameters.',
      'Process monitoring and data analytics applications.',
      'Reduced-order models for faster performance prediction.',
      'What-if analysis and operating scenario evaluation tools.',
      'Custom software interfaces and decision-support applications.',
      'Recommendations for improved process monitoring and control.',
    ] },
    related: ['Machine Learning and Data Intelligence', 'Chemical Engineering and Process Consulting', 'Software Development and Engineering Automation'],
  },
  {
    id: 'twins',
    tab: 'Digital Twins for the Process Industries',
    title: 'Digital Twins for the Process Industries',
    subtitle: 'Connecting Engineering Models, Simulation and Operational Data',
    intro: [
      'Digital twins create opportunities to connect engineering understanding of processes and equipment with information from actual industrial operations.',
      'At FluiDimensions, we bring together physics-based engineering models, advanced simulation, data-driven methods and software technologies to develop integrated modelling solutions for process industries.',
    ],
    left: { title: 'Depending on the application, these solutions can combine', items: [
      ['Physics-based process and equipment models', 'Representing the underlying engineering behaviour of processes and equipment.'],
      ['CFD and multiphysics simulation', 'Understanding complex flow, heat transfer, mass transfer, reactions and other interacting physical phenomena.'],
      ['Reduced-order and data-driven models', 'Making detailed engineering models more accessible for faster predictions and repeated evaluations.'],
      ['Operational data integration', 'Connecting engineering models with relevant process measurements and operational information.'],
      ['Predictive insights and what-if analysis', 'Evaluating operating scenarios, anticipating performance changes and supporting engineering decisions.'],
      ['Custom software and decision-support applications', 'Providing practical interfaces and tools through which engineering insights can be used.'],
    ] },
    right: { title: 'What we can deliver', items: [
      'Physics-based process and equipment models.',
      'Reduced-order and predictive models.',
      'Integrated modelling and simulation solutions.',
      'Data-connected process monitoring and analysis applications.',
      'What-if analysis and scenario evaluation tools.',
      'Custom software interfaces and engineering decision-support applications.',
      'Digital-twin solutions tailored to specific process and equipment requirements.',
    ] },
    outro: [
      'The scope and level of integration can be tailored to each application, from standalone predictive models to more connected digital-twin solutions. The objective is to move beyond isolated modelling and simulation studies towards connected engineering solutions that support process understanding, performance evaluation, monitoring and better operational decisions.',
    ],
    related: ['Machine Learning and Data Intelligence', 'Software Development and Engineering Automation', 'Chemical Engineering and Process Consulting'],
  },
];

export const chemicalPartner = {
  heading: 'Your Engineering Partner',
  text: 'Whether you are exploring a new molecule, developing a material, designing a process, evaluating equipment, improving an existing operation or exploring the potential of digital technologies, FluiDimensions can help turn complex engineering challenges into practical solutions.',
  tagline: 'Understand. Optimise. Innovate.',
  ctaHeading: 'Have an engineering challenge to discuss?',
  ctaText: 'Talk to FluiDimensions about your process, equipment or product development needs. We would be glad to explore how our engineering expertise and modelling capabilities can help.',
  button: 'Discuss an Engineering Challenge',
};
