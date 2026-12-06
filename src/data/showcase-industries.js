// Simulation result images for the industry pages (from the FluiDimensions profile deck).
// Edit titles and captions here; images live in public/images/<industry>/.

export const chemicalSlides = [
  { img: '/images/chemical/chemical-polymerization-reactor.webp', w: 264, h: 469, tag: "Reactor", title: "Polymerization reactor", text: "Velocity magnitude through a tall vessel with stacked impellers", label: "CFD velocity contours through a tall reactor vessel with seven stacked impellers and perforated internals." },
  { img: '/images/chemical/chemical-stirred-tank.webp', w: 362, h: 386, tag: "Reactor", title: "Stirred tank reactor", text: "Velocity on a mid-plane through a vessel with three impellers", label: "CFD velocity contours on a mid-plane through a stirred tank with three impellers." },
  { img: '/images/chemical/chemical-spray-drier.webp', w: 838, h: 319, tag: "Flow field", title: "Spray drier", text: "Swirling flow paths through a conical chamber, coloured by velocity", label: "CFD streamlines spiralling through a conical chamber, coloured by velocity." },
  { img: '/images/chemical/chemical-swirl-chamber.webp', w: 1400, h: 879, tag: "Flow field", title: "Swirl chamber flow", text: "Streamlines from an inlet duct into a swirling vessel", label: "CFD streamlines running through an inlet duct into a vessel where the flow swirls." },
  { img: '/images/chemical/chemical-gas-distributor.webp', w: 445, h: 347, tag: "Flow field", title: "Gas distributor region", text: "Meshed distributor zone with velocity contours above the inlet holes", label: "Computational mesh and velocity contours around a gas distributor with a row of inlet holes." },
  { img: '/images/chemical/chemical-electrolytic-cell.webp', w: 574, h: 521, tag: "Thermal", title: "Electrolytic cell", text: "Contours from minimum to maximum across a cell cross-section", label: "CFD contours across a cut-away electrolytic cell, from the minimum value at the wall to the maximum at the core." },
  { img: '/images/chemical/chemical-static-mixer.webp', w: 875, h: 435, tag: "Mixing", title: "Static mixer", text: "Helical mixing elements arranged along the pipe", label: "Three-dimensional model of the helical elements of a static mixer." },
  { img: '/images/chemical/chemical-reactor-mesh.webp', w: 878, h: 575, tag: "Geometry", title: "Reactor vessel model", text: "Computational mesh of a vessel with inlet pipes and internal tubes", label: "Computational mesh of a reactor vessel with inlet pipes, internal tubes and two outlet ports." },
];

export const pharmaSlides = [
  { img: '/images/pharma/pharma-scale-up.webp', w: 1400, h: 622, tag: "Scale-up", title: "Scale-up across vessel sizes", text: "Velocity contours in four vessels of increasing size", label: "CFD velocity contours in four stirred vessels of increasing size." },
  { img: '/images/pharma/pharma-bioreactor.webp', w: 219, h: 632, tag: "Bioreactor", title: "Bioreactor flow", text: "Velocity vectors around stacked impellers in a tall vessel", label: "CFD velocity vectors around four stacked impellers in a tall bioreactor." },
  { img: '/images/pharma/pharma-75l-vessel.webp', w: 359, h: 412, tag: "Scale-up", title: "75 L vessel", text: "Velocity vectors in a conical 75 L vessel", label: "CFD velocity vectors in a conical 75 litre vessel with internal baffles." },
  { img: '/images/pharma/pharma-500ml-vessel.webp', w: 234, h: 354, tag: "Scale-down", title: "500 ml vessel", text: "Velocity contours in a 500 ml vessel, for scale-down comparison", label: "CFD velocity contours in a 500 millilitre vessel with a U-shaped impeller." },
  { img: '/images/pharma/pharma-impeller-flow.webp', w: 734, h: 355, tag: "Mixing", title: "Flow beneath an impeller", text: "Velocity vectors under an impeller in a stirred vessel", label: "CFD velocity vectors beneath an impeller near the base of a stirred vessel." },
  { img: '/images/pharma/pharma-solid-suspension.webp', w: 207, h: 242, tag: "Suspension", title: "Solid suspension", text: "Particles suspended and settling in a baffled tank", label: "Particles lifted and settling inside a baffled tank with a central impeller." },
  { img: '/images/pharma/pharma-particle-plume.webp', w: 502, h: 580, tag: "Particles", title: "Particle tracks", text: "Particles carried through the vessel from the impeller region", label: "Particle tracks rising from an impeller through a cylindrical vessel." },
  { img: '/images/pharma/pharma-impeller-particles.webp', w: 404, h: 312, tag: "Particles", title: "Particles at the impeller", text: "Particle distribution around an impeller blade", label: "Particles gathered around an impeller blade inside a spherical vessel." },
];

export const oilgasSlides = [
  { img: '/images/oil-gas/oil-gas-three-phase-separator.webp', w: 809, h: 455, tag: "Separation", title: "Three-phase separator", text: "Volume fraction of water through a horizontal separator", label: "CFD volume fraction of water through a horizontal three-phase separator." },
  { img: '/images/oil-gas/oil-gas-separator-phases.webp', w: 880, h: 767, tag: "Separation", title: "Separator phase distribution", text: "Gas and oil volume fractions in horizontal separators", label: "CFD volume fractions of gas and of oil in horizontal separators." },
  { img: '/images/oil-gas/oil-gas-vertical-vessel.webp', w: 1280, h: 720, tag: "Flow field", title: "Vertical vessel flow", text: "Velocity magnitude in a vertical vessel with a side inlet", label: "CFD velocity magnitude in a vertical vessel with a side inlet pipe." },
  { img: '/images/oil-gas/oil-gas-submerged-jet.webp', w: 706, h: 602, tag: "Mixing", title: "Submerged jet", text: "Velocity magnitude in a circular tank with a jet entering from the side", label: "CFD velocity magnitude in a circular tank with a jet entering from the side." },
  { img: '/images/oil-gas/oil-gas-roaster-cooler.webp', w: 508, h: 536, tag: "Equipment", title: "Roaster and cooler", text: "Air velocity through a roaster and cooler housing", label: "CFD air velocity through a roaster and cooler housing with an outlet duct." },
  { img: '/images/oil-gas/oil-gas-inline-static-mixer.webp', w: 1022, h: 637, tag: "Mixing", title: "Inline static mixer", text: "Phase volume fractions along a pipe with mixing elements", label: "CFD volume fractions of vapour, condensate and aqueous phases along a pipe with static mixing elements." },
  { img: '/images/oil-gas/oil-gas-opposed-jets.webp', w: 1391, h: 790, tag: "Flow field", title: "Opposed jets", text: "Velocity field from jets meeting in a channel", label: "CFD velocity field from two opposed jets meeting in a channel." },
  { img: '/images/oil-gas/oil-gas-nozzle-flow.webp', w: 520, h: 179, tag: "Flow field", title: "Nozzle flow", text: "Streamlines through a nozzle and diffuser", label: "CFD streamlines passing through a nozzle and diffuser section." },
];

export const cementSlides = [
  { img: '/images/cement/cement-preheater-duct.webp', w: 600, h: 1380, tag: 'Flow field', title: 'Preheater duct flow', text: 'Velocity streamlines showing gas swirling up a preheater duct and through the bend', label: 'CFD streamlines coloured by velocity inside a tall preheater duct with a U-bend at the top.' },
  { img: '/images/cement/cement-filter-inlet.webp', w: 1280, h: 720, tag: 'Equipment', title: 'Filter inlet gas distribution', text: 'Streamlines through a multi-hopper filter chamber, showing how gas spreads across the plates', label: 'CFD streamlines coloured by velocity entering a filter chamber with four plate banks and three hoppers.' },
  { img: '/images/cement/cement-cyclone.webp', w: 336, h: 960, tag: 'Equipment', title: 'Cyclone gas path', text: 'Gas spiralling from the inlet down the cone, coloured by velocity', label: 'CFD streamlines spiralling down a cyclone from the tangential inlet to the cone outlet.' },
  { img: '/images/cement/cement-preheater-layout.webp', w: 1552, h: 1104, tag: 'Geometry', title: 'Preheater and duct layout', text: 'Cyclone stages and connecting ducts prepared for flow modelling', label: 'Three-dimensional model of preheater cyclone stages, riser duct and connecting ducts.' },
  { img: '/images/cement/cement-particle-tracking.webp', w: 940, h: 560, tag: 'Particles', title: 'Particle tracking', text: 'Particle tracks through a chamber, coloured along their path', label: 'Particle tracks through a rectangular chamber, coloured from blue to red along each path.' },
  { img: '/images/cement/cement-kiln-flame.webp', w: 1720, h: 420, tag: 'Combustion', title: 'Burner flame contours', text: 'Contours of the flame region developing from the burner along the kiln', label: 'Contour plot of the flame region extending from the burner along a rotary kiln.' },
];


export const aerospaceSlides = [
  { img: '/images/aerospace/aerospace-airfoil-mach-gradient.webp', w: 345, h: 212, tag: "Aerodynamics", title: "Airfoil with adaptive refinement", text: "Mach gradient around an airfoil on an adaptively refined mesh", label: "CFD Mach gradient around an airfoil, computed with adaptive mesh refinement." },
  { img: '/images/aerospace/aerospace-airfoil-mach-number.webp', w: 330, h: 212, tag: "Aerodynamics", title: "Transonic flow over an airfoil", text: "Mach number field showing a high-speed region above the airfoil", label: "CFD Mach number field around an airfoil, with a high-speed region above the upper surface." },
  { img: '/images/aerospace/aerospace-hypersonic-spacecraft.webp', w: 742, h: 407, tag: "Hypersonic", title: "Hypersonic spacecraft shock layer", text: "Shock layer around a spacecraft on a polyhedral mesh", label: "CFD shock layer around a spacecraft body on a polyhedral mesh." },
  { img: '/images/aerospace/aerospace-slender-body-pressure.webp', w: 1300, h: 620, tag: "Aerodynamics", title: "Pressure around a slender body", text: "Pressure contours along a slender body and its wake", label: "CFD pressure contours along a slender body and its wake." },
  { img: '/images/aerospace/aerospace-hoop-stress.webp', w: 727, h: 387, tag: "Structures", title: "Hoop stress on a shell", text: "Hoop stress distribution over an ellipsoidal shell", label: "Contours of hoop stress over an ellipsoidal shell, from low (blue) to high (red)." },
  { img: '/images/aerospace/aerospace-boundary-layer-mesh.webp', w: 1309, h: 535, tag: "Meshing", title: "Boundary-layer mesh", text: "Mesh refined towards the surface of an airfoil", label: "Computational mesh refined in layers towards the surface of an airfoil." },
];

export const automotiveSlides = [
  { img: '/images/automotive/automotive-battery-module-temperature.webp', w: 663, h: 486, tag: "Battery", title: "Battery module temperature", text: "Temperature along a row of five cells between cooling blocks", label: "Temperature contours along a row of five battery cells between two cooling blocks." },
  { img: '/images/automotive/automotive-pouch-cell.webp', w: 211, h: 301, tag: "Battery", title: "Pouch cell", text: "Contours across a pouch cell inside its housing", label: "Contour plot across a pouch battery cell inside its housing." },
  { img: '/images/automotive/automotive-cylindrical-cells.webp', w: 288, h: 327, tag: "Battery", title: "Cylindrical cells", text: "Surface contours on three cylindrical cells", label: "Surface contours on three cylindrical battery cells." },
  { img: '/images/automotive/automotive-cell-stack-cooling.webp', w: 666, h: 622, tag: "Battery", title: "Cell stack and cooling plates", text: "Contours on a stacked cell and serpentine cooling plates", label: "Contours on a stacked battery cell with serpentine cooling plates." },
  { img: '/images/automotive/automotive-vehicle-aerodynamics.webp', w: 1400, h: 670, tag: "Aerodynamics", title: "Vehicle aerodynamics", text: "Streamlines over a vehicle body and underbody", label: "CFD streamlines flowing over and beneath a vehicle body." },
];
