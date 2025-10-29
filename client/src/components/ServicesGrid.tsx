import ServiceCard from "./ServiceCard";
import { Ship, Package, Container, Anchor, TruckIcon, Handshake } from "lucide-react";

const services = [
  {
    icon: Ship,
    title: "NVOCC & Freight Forwarding",
    description: "We operate as a Non-Vessel Operating Common Carrier (NVOCC) for imports and exports, issuing bills of lading and ensuring seamless cargo movement.",
  },
  {
    icon: Package,
    title: "Multimodal Logistics & Cargo Handling",
    description: "Expert handling of projects, bulk & break-bulk shipments, with secure loading, unloading, storage, and inland movement coordination.",
  },
  {
    icon: Container,
    title: "Container Leasing & Management",
    description: "We own, lease, and manage shipping containers including dry, refrigerated, ISO tanks, and special equipment with full yard operations.",
  },
  {
    icon: Anchor,
    title: "Vessel Husbanding & Stevedoring",
    description: "Essential vessel services including ship agency, crew handling, bunkering, port arrangements, and efficient cargo operations.",
  },
  {
    icon: TruckIcon,
    title: "End-to-End Supply Chain Solutions",
    description: "Integrated solutions covering customs clearance, inland transportation, warehousing, last-mile delivery, and trade consultancy.",
  },
  {
    icon: Handshake,
    title: "Strategic Partnerships & Expansion",
    description: "Global collaborations through joint ventures enhancing operational efficiency, technology adoption, and business expansion.",
  },
];

export default function ServicesGrid() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-services-heading">
            Our Services & Offerings
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Comprehensive shipping and logistics solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={index} {...service} />
          ))}
        </div>
      </div>
    </section>
  );
}
