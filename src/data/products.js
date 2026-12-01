export const products = [
  {
    slug: "raw-tamarind-seeds",
    tag: "PRODUCT 01",
    type: "UNROASTED",
    name: "Raw Tamarind Seeds",
    enquiryOption: "Raw tamarind seeds",
    cardTheme: "raw",
    image: "/images/raw-seeds.jpeg",
    shortDescription:
      "Raw tamarind seeds supplied for business and bulk requirements.",
    fullDescription:
      "Carefully sourced raw tamarind seeds supplied directly to traders, processors, and industrial clients with flexible bulk quantities.",
    enquiryCta: "Enquire about raw seeds",
    highlights: [
      "Carefully sourced raw seed stock",
      "Suitable for processing, trading, and industrial use",
      "Direct supply from Punganur, Andhra Pradesh",
      "Bulk quantities available on enquiry"
    ]
  },
  {
    slug: "white-roasted-tamarind-seeds",
    tag: "PRODUCT 02",
    type: "MACHINE ROASTED",
    name: "White Roasted Tamarind Seeds (White Pappu)",
    enquiryOption: "White roasted tamarind seeds (White Pappu)",
    cardTheme: "roasted",
    image: "/images/roasted-seeds.jpeg",
    shortDescription:
      "White roasted tamarind seeds processed using roasting machinery at our factory.",
    fullDescription:
      "Processed in our Punganur facility using dedicated roasting machinery, our white roasted tamarind seeds are prepared for consistent commercial and industrial supply.",
    enquiryCta: "Enquire about roasted seeds",
    highlights: [
      "Machine-roasted in our Punganur processing unit",
      "Prepared for commercial and bulk buyers",
      "Consistent batch handling and dispatch",
      "Available for 1,000 kg, 2,000 kg, and custom bulk orders"
    ]
  }
];

export const processSteps = [
  {
    number: "01",
    title: "Purchase",
    description: "We purchase raw tamarind seeds for processing and supply."
  },
  {
    number: "02",
    title: "Roast",
    description: "Seeds are roasted using machinery at our factory."
  },
  {
    number: "03",
    title: "Supply",
    description: "We sell raw and white roasted seeds to our clients."
  }
];

export const factoryPhotos = [
  {
    src: "/images/factory-unit.jpg",
    title: "Processing Unit & Courtyard",
    caption: "Sri Satyanarayana Mill facility in Punganur, Andhra Pradesh."
  },
  {
    src: "/images/machine.jpeg",
    title: "Roasting Machinery",
    caption: "In-factory roasting unit preparing white roasted tamarind seeds (White Pappu)."
  },
  {
    src: "/images/white-pappu-finishing.jpg",
    title: "White Pappu Finishing Process",
    caption: "Finished white roasted tamarind seeds (White Pappu) collected in the factory storage bay for bulk packing."
  },
  {
    src: "/images/factory-yard.jpg",
    title: "Mill Premises & Yard",
    caption: "Procurement, handling, and bulk dispatch operations."
  }
];

export function getProductBySlug(slug) {
  return products.find((product) => product.slug === slug) || null;
}
