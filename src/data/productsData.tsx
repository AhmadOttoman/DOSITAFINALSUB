import uvSystemsDrinking1 from "@/assets/uv-systems-drinking-1.png";
import uvSystemsDrinking3 from "@/assets/uv-systems-drinking-3.png";
import uvSystemsDrinking5 from "@/assets/uv-systems-drinking-5.png";
import csiSystemsDrinking1 from "@/assets/csi-systems-drinking-1.png";
import csiSystemsDrinking2 from "@/assets/csi-systems-drinking-2.png";
import csiSystemsDrinking3 from "@/assets/csi-systems-drinking-3.png";
import csiSystemsDrinking4 from "@/assets/csi-systems-drinking-4.png";
import csiSystemsDrinking5 from "@/assets/csi-systems-drinking-5.png";
import dosuvSystems1 from "@/assets/dosuv-systems-1.png";
import dosuvSystems2 from "@/assets/dosuv-systems-2.png";
import heaterSystems1 from "@/assets/heater-systems-1.png";
import heaterSystems2 from "@/assets/heater-systems-2.png";
import dosingSystemsImg from "@/assets/dosing-systems.jpg";
import circulationPumpsImg from "@/assets/circulation-pumps.jpg";
import treatmentSystemsImg from "@/assets/treatment-systems.jpg";
import heroEquipmentImg from "@/assets/hero-equipment.jpg";
import { Zap, Atom, Thermometer, FlaskConical, Gauge, Layers, SlidersHorizontal } from "lucide-react";

export interface Product {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: JSX.Element;
  features: string[];
  specifications?: Record<string, string>;
  specificationBullets?: string[];
  introduction?: string;
  overviewTitle?: string;
  certifications?: { title: string; url: string }[];
  manuals?: { title: string; url: string }[];
  brochures?: { title: string; url: string }[];
  safetyInstallationBullets?: string[];
  safetyInstallationTitle?: string;
  productImages?: string[];
  backPath?: string;
  backLabel?: string;
}

export const uvSystemsProduct: Product = {
  id: "uv-systems-drinking",
  title: "UV Systems",
  description: "Advanced ultraviolet disinfection systems for chemical-free drinking water treatment and pathogen elimination.",
  image: uvSystemsDrinking5,
  icon: <Zap className="h-8 w-8 text-primary" />,
  features: [
    "UV-C technology for disinfection",
    "No chemical residue or byproducts",
    "Low maintenance requirements",
    "Automatic intensity monitoring",
    "Energy efficient LED options",
    "Real-time performance tracking"
  ],
  specifications: {
    "Lamps": "Our product range utilizes the low-pressure lamps.",
    "Dosage": "The dosage of our product range is (30 – 40) mJ/cm².",
    "Tested pressure": "The tested pressure is 10 bars for the UVSafe range.",
    "UV lamp life": "The expected life of the UV lamps is (8,000 – 10,000) hours.",
    "Accessories": "Our product range includes UV intensity monitoring.",
    "Options": "Optional features include BMS, flow switches and an hour counter.",
  },
  introduction: `UV disinfection systems refer to the application of Ultra Violet radiation, ideally at 254nm wavelength, to neutralize pollutant organisms such as: viruses, bacteria, & fungi; in the air, water, or on surfaces intended for disinfection. The disinfection depends largely on the radiation dose & the exposure time.

This process leaves no trace in or on the disinfected medium or surface, & creates no byproducts

Dosita has been a developer & supplier of UV disinfection systems since 2000, with a product ranges in air disinfection, potable water, & waste water, for projects in residential, commercial, & industrial facilities.`,
  certifications: [
    { title: "ISO 9001:2015", url: "/certifications/dosita-iso-9001-2027.pdf" },
    { title: "WRAS", url: "/certifications/uv-wras-certificate-2029.pdf" },
    { title: "UDEM", url: "/certifications/uv-udem-2025.pdf" },
    { title: "NSF", url: "/certifications/uv-nsf-test-report-2024.pdf" },
  ],
  manuals: [
    { title: "UVSafe Brochure", url: "/manuals/uvisafe-brochure-1-5.pdf" },
  ],
  productImages: [
    uvSystemsDrinking3,
    uvSystemsDrinking1,
  ],
};

export const dosuvSystemsPoolProduct: Product = {
  ...uvSystemsProduct,
  id: "dosuv-systems-pool",
  title: "UV Systems",
  image: dosuvSystems1,
  productImages: [dosuvSystems2],
  manuals: [
    { title: "DosUV Brochure", url: "/manuals/dosuv-brochure-1-2.pdf" },
  ],
};

export const copperSilverIonizationProduct: Product = {
  id: "copper-silver-ionization-drinking",
  title: "Copper Silver Ionization",
  description: "Eco-friendly copper-silver ionization systems for natural drinking water sanitization using mineral technology.",
  image: csiSystemsDrinking1,
  icon: <Atom className="h-8 w-8 text-primary" />,
  features: [
    "Natural mineral sanitization",
    "Long-lasting copper electrodes",
    "Mineral-based water treatment",
    "Reduced chemical requirements",
    "Automatic ion level control",
    "Environmentally friendly process"
  ],
  specificationBullets: [
    "Our product range adopts Cu:AG 90:10, or 99.99 pure copper, depending on the requirements.",
    "Our vessels are SS316, & tested to 10 bars.",
    "Programmable controller for voltage, amperes, & time.",
    "Flow meters & BMS control meters are available options.",
    "Standard range (see brochure) & custom made units.",
  ],
  overviewTitle: "Overview",
  introduction:
    "CSI disinfection, is the process of releasing ions to a water supply with the purpose of neutralizing harmful organisms, most commonly for Legionella. The concept was devised & developed by NASA in the 60's, & gradually made its presence into civilian applications for its effect on pathogens.",
  certifications: [
    { title: "ISO 9001:2015", url: "/certifications/dosita-iso-9001-2027.pdf" },
    { title: "WRAS", url: "/certifications/csi-wras-certificate-2029.pdf" },
    { title: "UDEM", url: "/certifications/csi-udem-2025.pdf" },
    { title: "NSF", url: "/certifications/csi-nsf-test-report-2024.pdf" },
  ],
  brochures: [
    { title: "IonSafe Brochure 1.0", url: "/manuals/ionsafe-brochure-1-0.pdf" },
  ],
  productImages: [
    csiSystemsDrinking2,
    csiSystemsDrinking4,
    csiSystemsDrinking3,
    csiSystemsDrinking5,
  ],
};

export const drinkingWaterProducts: Product[] = [
  uvSystemsProduct,
  copperSilverIonizationProduct,
];

export const dosingSystemsProduct: Product = {
  id: "dosing-systems",
  title: "Dosing Systems",
  description:
    "Precision chemical dosing systems engineered for accurate, automated water treatment across potable water, swimming pools, and industrial facilities.",
  image: dosingSystemsImg,
  icon: <FlaskConical className="h-8 w-8 text-primary" />,
  features: [
    "High-accuracy proportional chemical dosing",
    "Chemical-resistant PVDF, PTFE, and SS316 wetted parts",
    "Automated pH, ORP, and chlorine feedback control",
    "Pre-engineered skid-mounted and modular configurations",
    "BMS and 4–20 mA signal integration",
    "Built-in low-level and pressure safety protection",
  ],
  overviewTitle: "Overview",
  introduction: `Dosita chemical dosing systems deliver precise, repeatable injection of treatment chemicals to maintain optimal water chemistry across drinking water networks, swimming pools, cooling loops, and industrial processes.

Engineered with corrosion-resistant materials and intelligent control options, our dosing range minimizes chemical waste while ensuring consistent regulatory compliance and reliable long-term operation.

Explore our specialized dosing products below to select individual metering pumps, complete pre-assembled dosing skids, or automated monitoring and control panels tailored to your installation.`,
  productImages: [
    circulationPumpsImg,
    treatmentSystemsImg,
    heroEquipmentImg,
  ],
};

export const swimmingPoolProducts: Product[] = [
  {
    id: "electrical-heater",
    title: "Electrical Heater",
    description: "Efficient electric heating systems for optimal swimming pool water temperature control in all applications.",
    image: heaterSystems1,
    icon: <Thermometer className="h-8 w-8 text-primary" />,
    features: [
      "Energy efficient heating elements",
      "Digital temperature controls",
      "Corrosion resistant construction",
      "Multiple power configurations",
      "Safety shutdown systems",
      "Modular design options"
    ],
    introduction:
      "Electrical heaters are the Ideal choice for maintaining adequate water temperatures for your swimming pool or Jacuzzi all year long, provided with low maintenance & high-quality components.",
    specificationBullets: [
      "Heavy duty body made from marine grade SS316.",
      "Highly corrosion & chemical resistant heating elements made from pure Titanium.",
      "3-phase, 380V connection; with single phase models available for some sizes.",
      "50Hz frequency, with the option for 60Hz partially available.",
      "Model range from (9 – 24)kW.",
      "Multiple levels of protection for every unit including temperature controllers, thermal protection, & flow switchs, proper electrical connection on site to be administrated by competent technicians.",
      "Digital & analog models available.",
    ],
    safetyInstallationTitle: "Safety & Installation Notes",
    safetyInstallationBullets: [
      "It is the customer's responsibility to select a suitable ELCB for further protection against electrical leakage.",
      "It is the customer's responsibility to select the proper full gauge copper cable with the minimum size as recommended by the supplier.",
      "The heaters size recommended by the manufacturer is based on fixed parameters (such as a 72 hour period to achieve the desired heat, & DT of 17°C), other parameters may apply for proper heating, such as outdoor weather conditions, & the swimming pool surface area, air conditioning for indoor pools. The customer is responsible for requesting the proper heater size.",
    ],
    brochures: [
      { title: "StratoHeat Brochure 1.0", url: "/manuals/stratoheat-brochure-1-0.pdf" },
    ],
    productImages: [heaterSystems2],
  },
  dosuvSystemsPoolProduct,
  copperSilverIonizationProduct,
  dosingSystemsProduct,
];

export const dosingSystemsSubProducts: Product[] = [
  {
    id: "chemical-dosing-pumps",
    title: "Chemical Dosing Pumps",
    description:
      "Solenoid and motor-driven metering pumps delivering precise, repeatable chemical injection across low- and high-pressure water systems.",
    image: circulationPumpsImg,
    icon: <Gauge className="h-8 w-8 text-primary" />,
    features: [
      "Electromagnetic and mechanical diaphragm options",
      "Wide turndown ratio with fine stroke adjustment",
      "PVDF, PP, and SS316 pump head configurations",
      "Proportional dosing via pulse or 4–20 mA input",
      "Dry-running and low-level protection",
      "IP65-rated corrosion-resistant housing",
    ],
    overviewTitle: "Overview",
    introduction: `Dosita chemical dosing pumps are engineered for accurate metering of disinfectants, pH adjusters, coagulants, and scale inhibitors in residential, commercial, and municipal water treatment systems.

Available in both compact solenoid-driven models and heavy-duty motor-driven configurations, each unit provides reliable repeatability against varying system backpressures with minimal maintenance requirements.`,
    specificationBullets: [
      "Flow rate range from 0.5 L/h up to 1,000 L/h depending on pump series.",
      "Operating discharge pressures up to 16 bar for demanding injection points.",
      "Wetted components available in PVDF, PTFE diaphragm, ceramic balls, and SS316.",
      "Manual, pulse (water meter), and analog 4–20 mA proportional control modes.",
      "Level switch input for automatic pump stop on low chemical tank level.",
      "Power supply options: 220–240V single-phase and 380–415V three-phase (50/60 Hz).",
    ],
    safetyInstallationTitle: "Safety & Installation Notes",
    safetyInstallationBullets: [
      "Verify chemical compatibility of the selected pump head, seals, and tubing prior to commissioning.",
      "Install a backpressure and pressure relief valve on the discharge line for safe, accurate dosing.",
      "Mount the pump in a ventilated area protected from direct sunlight and extreme ambient temperatures.",
    ],
    productImages: [dosingSystemsImg],
    backPath: "/products/dosing-systems",
    backLabel: "Back to Dosing Systems",
  },
  {
    id: "dosing-skids-tanks",
    title: "Dosing Skids & Tanks",
    description:
      "Pre-assembled chemical storage tanks, mixers, and turnkey dosing skids built for rapid installation and safe chemical handling.",
    image: treatmentSystemsImg,
    icon: <Layers className="h-8 w-8 text-primary" />,
    features: [
      "Turnkey factory-tested skid assemblies",
      "UV-stabilized HDPE chemical tanks with bunds",
      "Duty/standby pump manifold configurations",
      "Integrated calibration columns and pressure gauges",
      "Electric agitators for chemical preparation",
      "Custom sizing for commercial and municipal plants",
    ],
    overviewTitle: "Overview",
    introduction: `Our chemical dosing skids and tank packages combine storage, mixing, metering, and safety instrumentation onto a single corrosion-resistant frame for plug-and-play site installation.

Every skid is pressure-tested before delivery and can be customized with single or duty/standby pumps, secondary containment bunds, calibration pots, and local control panels to match project specifications.`,
    specificationBullets: [
      "Standard HDPE chemical tank capacities from 100 L to 2,000 L, with custom capacities available.",
      "Corrosion-resistant PP, PVC, or SS316 skid frames and piping manifolds.",
      "Duty/standby dosing pump arrangement with isolation valves and Y-strainers.",
      "Integrated calibration cylinder, pulsation dampener, and pressure relief valve options.",
      "High-speed or slow-speed chemical mixers with SS316 or coated shafts.",
      "Secondary containment spill bunds and dual-stage level switches for operator safety.",
    ],
    safetyInstallationTitle: "Safety & Installation Notes",
    safetyInstallationBullets: [
      "Position the dosing skid on a flat, chemical-resistant floor surface with adequate service clearance.",
      "Ensure separate containment and ventilation when installing incompatible chemicals (such as acids and sodium hypochlorite).",
      "Flush and hydrostatically verify all suction and discharge connections before introducing chemical reagents.",
    ],
    productImages: [dosingSystemsImg, heroEquipmentImg],
    backPath: "/products/dosing-systems",
    backLabel: "Back to Dosing Systems",
  },
  {
    id: "dosing-controllers-analyzers",
    title: "Dosing Controllers & Analyzers",
    description:
      "Automated water quality monitoring and proportional dosing controllers for continuous pH, ORP, conductivity, and chlorine regulation.",
    image: heroEquipmentImg,
    icon: <SlidersHorizontal className="h-8 w-8 text-primary" />,
    features: [
      "Multi-parameter pH, ORP, chlorine, and conductivity monitoring",
      "PID and proportional pump control outputs",
      "Flow-cell sensor assemblies with sample valves",
      "Alarm relays and overdose time-out protection",
      "Modbus / BMS communication capability",
      "Backlit digital interface with guided calibration",
    ],
    overviewTitle: "Overview",
    introduction: `Dosita dosing controllers and online water analyzers provide continuous real-time measurement and automated feedback control for chemical dosing installations.

By pairing precision electrodes with intelligent proportional and PID control algorithms, the controller maintains target disinfectant and pH levels automatically while protecting downstream equipment from under- or over-dosing.`,
    specificationBullets: [
      "Supported parameters include pH, ORP (Redox), free/total chlorine, conductivity, and temperature.",
      "Multiple relay, pulse frequency, and 4–20 mA analog outputs for direct pump control.",
      "Transparent acrylic flow cell with built-in flow switch and sample draw-off valve.",
      "Configurable overdose timer, flow-loss interlock, and chemical tank low-level alarms.",
      "Optional RS485 Modbus RTU and BMS integration for centralized facility monitoring.",
      "IP65 wall-mounted enclosure engineered for humid plant-room environments.",
    ],
    safetyInstallationTitle: "Safety & Installation Notes",
    safetyInstallationBullets: [
      "Connect the flow-switch interlock to halt chemical dosing automatically whenever circulation flow stops.",
      "Calibrate pH, ORP, and chlorine probes periodically using certified buffer solutions.",
      "Route low-voltage sensor cables separately from high-voltage pump power lines to prevent signal interference.",
    ],
    productImages: [dosingSystemsImg, treatmentSystemsImg],
    backPath: "/products/dosing-systems",
    backLabel: "Back to Dosing Systems",
  },
];
