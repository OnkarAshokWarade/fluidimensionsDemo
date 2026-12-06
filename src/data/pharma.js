// Pharmaceutical industry page copy, as supplied by the client (Pharmaceutical Industry.docx). Keep the wording verbatim.
// Block types: p paragraph, strong bold paragraph, h bold sub-heading, note information box, list one box
// (title optional; items are strings or [term, description]), pair two boxes side by side.

export const pharmaHero = {
  h1: 'Engineering Solutions for the Pharmaceutical Industry',
  lead: 'Improving Process Understanding. Enabling Better Manufacturing Decisions.',
};

export const pharmaOverview = [
  'Pharmaceutical manufacturing demands a high level of process control and consistency. Product quality depends on the formulation and materials used, and equally on how processes behave inside reactors, bioreactors and other production equipment.',
  'Challenges such as batch-to-batch variation, scale-up, technology transfer, mixing, heat and mass transfer, crystallisation and equipment performance can affect product quality, production efficiency and manufacturing flexibility.',
  'FluiDimensions combines chemical engineering, process modelling, computational fluid dynamics (CFD), equipment engineering and software development to help pharmaceutical and biopharmaceutical companies understand these challenges and evaluate practical solutions.',
  'Our focus is on connecting engineering insight with manufacturing needs—from process development and equipment design to scale-up, performance prediction and process intelligence.',
];

export const pharmaHelpHeading = 'Understanding and Improving Pharmaceutical Processes';

const deliver = 'What this can deliver';

export const pharmaTabs = [
  {
    id: 'consistency',
    tab: 'Process Consistency and Product Quality',
    title: 'Process Consistency and Product Quality',
    blocks: [
      { p: 'Achieving consistent product quality requires an understanding of how process inputs, material properties, equipment design and operating conditions influence the final product.' },
      { p: 'Changes in mixing, temperature, residence time, shear, mass transfer or other process conditions can affect reaction performance, impurity formation and product characteristics. Understanding these relationships is important when investigating process variability or evaluating changes to an existing process.' },
      { p: 'FluiDimensions uses process modelling and engineering analysis to investigate the relationship between process conditions and equipment performance.' },
      { pair: [
        { title: 'Areas where we can contribute include', items: [
          'Understanding the influence of operating conditions on process performance',
          'Investigating mixing and temperature non-uniformity',
          'Evaluating the effects of equipment configuration and operating parameters',
          'Assessing process sensitivity to variations in inputs and operating conditions',
          'Developing models to support process optimisation and risk assessment',
        ] },
        { title: deliver, items: [
          'Process performance assessments',
          'Identification of potential sources of process variability',
          'Sensitivity studies and evaluation of operating parameters',
          'Engineering recommendations to support more consistent operation',
          'Models to support process development and optimisation',
        ] },
      ] },
    ],
  },
  {
    id: 'reactor',
    tab: 'Reactor and Bioreactor Engineering',
    title: 'Reactor and Bioreactor Engineering',
    blocks: [
      { p: 'Reactors and bioreactors are central to many pharmaceutical and biopharmaceutical manufacturing processes. Their performance depends on the interaction of mixing, fluid flow, heat transfer, mass transfer, reaction kinetics and, in gas-liquid systems, gas dispersion.' },
      { p: 'In bioreactors and fermenters, factors such as aeration, shear, mixing uniformity, bubble size, oxygen transfer, carbon dioxide removal and pH control can influence process performance and biological productivity.' },
      { p: 'FluiDimensions applies CFD and process modelling to understand equipment behaviour and evaluate design and operating conditions.' },
      { pair: [
        { title: 'Our engineering areas include', items: [
          'Mixing and hydrodynamic performance',
          'Impeller configuration and operating speed',
          'Gas dispersion and sparger design',
          'Shear distribution and mixing uniformity',
          'Gas-liquid mass transfer, including oxygen transfer and CO₂ stripping',
          'Heat transfer and temperature distribution',
          'Evaluation of reactor and bioreactor performance at different operating conditions',
        ] },
        { title: deliver, items: [
          'Reactor and bioreactor performance assessments',
          'Mixing, shear and flow-distribution analysis',
          'Evaluation of impeller and sparger configurations',
          'Assessment of mass-transfer performance',
          'Recommendations on equipment design and operating conditions',
        ] },
      ] },
    ],
  },
  {
    id: 'scaleup',
    tab: 'Scale-up, Scale-down and Technology Transfer',
    title: 'Scale-up, Scale-down and Technology Transfer',
    blocks: [
      { p: 'Moving a process from laboratory development to pilot and commercial production calls for more than increasing equipment size. Differences in vessel geometry, impeller arrangement, mixing patterns, shear, gas dispersion and heat and mass transfer can change how the process behaves.' },
      { p: 'Conventional scale-up criteria may not capture every important aspect of a complex process. A better understanding of the underlying hydrodynamics and transport phenomena can help identify which parameters need to be maintained and which operating conditions need to be adjusted.' },
      { p: 'FluiDimensions uses CFD and process modelling to investigate equipment behaviour across scales and evaluate the implications of different scale-up strategies.' },
      { pair: [
        { title: 'Our work can address', items: [
          'Differences in reactor geometry and impeller configurations',
          'Mixing time and flow distribution across scales',
          'Shear levels and local hydrodynamic conditions',
          'Gas dispersion and gas-liquid mass transfer',
          'Heat and mass transfer limitations',
          'Evaluation of operating conditions to achieve comparable process performance',
        ] },
        { title: deliver, items: [
          'Scale-up and scale-down engineering assessments',
          'Comparison of equipment performance across scales',
          'Evaluation of critical operating parameters',
          'Recommended operating windows and design considerations',
          'Modelling support for technology transfer and process development',
        ] },
      ] },
    ],
  },
  {
    id: 'crystallisation',
    tab: 'Crystallisation and Process Development',
    title: 'Crystallisation and Process Development',
    blocks: [
      { p: 'Crystallisation is an important operation in the production and purification of many active pharmaceutical ingredients. Crystal size distribution, shape and polymorphic form can influence downstream operations such as filtration, washing, drying and dissolution.' },
      { p: 'Mixing and local process conditions can affect the environment in which crystals form and grow. These conditions may also change significantly when a process moves from laboratory to production scale.' },
      { p: 'FluiDimensions has engineering capabilities in modelling flow, mixing, heat and mass transfer, and process behaviour that can be applied to crystallisation challenges.' },
      { pair: [
        { title: 'Potential areas of contribution include', items: [
          'Mixing and flow analysis in crystallisation equipment',
          'Evaluation of impeller and vessel configurations',
          'Assessment of temperature and concentration distribution',
          'Investigation of scale-up effects on mixing and process conditions',
          'Engineering analysis to support crystalliser design and operation',
        ] },
        { title: deliver, items: [
          'Crystalliser mixing and performance assessments',
          'Evaluation of equipment configurations and operating conditions',
          'Engineering insight into scale-up considerations',
          'Modelling support for process development and optimisation',
        ] },
      ] },
      { p: 'Our emphasis is on the engineering factors influencing crystallisation performance. The specific scope of modelling and analysis depends on the process, available data and the physical phenomena that need to be represented.' },
    ],
  },
  {
    id: 'modelling',
    tab: 'Process Modelling, Continuous Manufacturing and Optimisation',
    title: 'Process Modelling, Continuous Manufacturing and Optimisation',
    blocks: [
      { p: 'Mathematical process models can help evaluate manufacturing routes, equipment configurations and operating strategies before committing to extensive experimental work.' },
      { p: 'They can also help examine how variations in feed properties, material inputs and operating conditions propagate through a process and influence the final output.' },
      { pair: [
        { title: 'FluiDimensions works with process modelling and simulation to support', items: [
          'Evaluation of process flowsheets and manufacturing schemes',
          'Steady-state and dynamic process analysis',
          'Equipment configuration and process design studies',
          'Sensitivity analysis and process optimisation',
          'Assessment of input variability and its impact on process performance',
          'Evaluation of process control strategies',
          'Batch-to-continuous process development and equipment assessment',
        ] },
        { title: deliver, items: [
          'Process flowsheet models',
          'Steady-state and dynamic process assessments',
          'Process optimisation and sensitivity studies',
          'Evaluation of batch and continuous manufacturing options',
          'Engineering inputs for process control and monitoring strategies',
        ] },
      ] },
      { p: 'For continuous processing, engineering considerations may include residence time, mixing, heat exchange, flow distribution and temperature control in tubular or other continuous reactors.' },
    ],
  },
  {
    id: 'rom',
    tab: 'From Detailed Simulation to Fast Performance Prediction',
    title: 'From Detailed Simulation to Fast Performance Prediction',
    subtitle: 'Reduced-Order Models for Reactor Performance and Production Decision Support',
    blocks: [
      { p: 'Detailed CFD simulations can provide valuable insight into reactor performance, but evaluating every possible combination of equipment, operating volume and speed through a full simulation can be time-consuming.' },
      { p: 'Reduced-order models offer a way to make the results of detailed engineering models available through faster predictions.' },
      { p: 'In one application, FluiDimensions developed CFD models of reactors at different operating volumes and impeller speeds. These simulations were used to develop reduced-order models that predict parameters such as average shear, mixing time and power consumption.' },
      { p: 'The models were developed using reduced-order modelling tools and Python, and exported in a format suitable for integration into a custom application. A locally hosted interface was developed to make the predictions accessible to users.' },
      { h: 'Why this matters for pharmaceutical manufacturing' },
      { p: 'Consider a manufacturer operating multiple reactor facilities across different sites. Production requirements may change depending on market demand, product requirements and equipment availability.' },
      { list: { title: 'A performance-prediction tool can help engineers evaluate questions such as', items: [
        'Can an available reactor be used for a particular production requirement?',
        'What operating conditions should be considered?',
        'How will mixing, shear and power consumption change?',
        'Which equipment and operating combination is likely to meet the required process conditions?',
      ] } },
      { p: 'This approach can support faster engineering evaluations and production planning by making detailed engineering knowledge more accessible.' },
      { note: 'The application described here is a model-based prediction and decision-support tool, with scope to extend towards a live digital twin connected to plant operating data.' },
    ],
  },
  {
    id: 'fermentiq',
    tab: 'Bringing Process Intelligence to Pharmaceutical Manufacturing',
    title: 'Bringing Process Intelligence to Pharmaceutical Manufacturing',
    subtitle: 'Ferment IQ: A Demonstration of What Can Be Developed',
    blocks: [
      { p: 'Pharmaceutical and biopharmaceutical manufacturing generates process data that can provide valuable insight into batch performance, process consistency and potential deviations. The challenge is to bring this information together in a way that helps engineers and operations teams understand what is happening and decide what to do next.' },
      { strong: 'Ferment IQ is a demonstration of how FluiDimensions can combine process monitoring, machine learning, predictive models and engineering knowledge into an integrated process-intelligence application.' },
      { p: 'The demonstration brings together capabilities such as:' },
      { list: { items: [
        ['Process monitoring', 'Tracking critical process parameters and their trends against defined targets.'],
        ['Golden Batch comparison', 'Comparing current batch behaviour with a reference batch to identify deviations.'],
        ['Predictive insights', 'Using machine learning models to predict selected process KPIs.'],
        ['Process Assistant', 'Helping interpret process behaviour, understand deviations and explore possible responses.'],
        ['Intelligent Simulator', 'Supporting offline what-if studies and operator learning.'],
      ] } },
      { note: 'Ferment IQ currently demonstrates this approach in the context of fermentation processes. It is presented as a demonstration of what can be developed for fermentation processes.' },
      { strong: 'The opportunity is to develop applications around your process.' },
      { p: 'The same underlying approach can be explored for other pharmaceutical manufacturing operations—for example, monitoring critical process parameters, identifying deviations, predicting process outcomes or supporting operating decisions.' },
      { p: 'Working with customers, FluiDimensions can identify suitable applications and develop solutions around their specific processes, data, engineering models and operational requirements.' },
    ],
  },
];

export const pharmaPartner = {
  heading: 'Solving Complex Engineering Challenges. Driving Better Performance.',
  button: 'Discuss a Pharmaceutical Engineering Challenge with FluiDimensions',
};
