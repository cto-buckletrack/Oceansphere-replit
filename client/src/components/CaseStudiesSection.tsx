import CaseStudyCard from "./CaseStudyCard";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";
import odcImage from "@assets/generated_images/ODC_cargo_loading_operation_80643c42.png";
import containerImage from "@assets/generated_images/Container_terminal_operations_6a4587ba.png";
import vesselImage from "@assets/generated_images/Vessel_stevedoring_operations_f38a947f.png";

const caseStudies = [
  {
    imageSrc: odcImage,
    title: "Heavy ODC Equipment Transport",
    category: "ODC Projects",
    description: "Successfully transported oversized industrial equipment across international waters with specialized handling.",
  },
  {
    imageSrc: containerImage,
    title: "Multi-Modal Container Solutions",
    category: "Container Logistics",
    description: "Coordinated seamless container movement through multiple transport modes ensuring timely delivery.",
  },
  {
    imageSrc: vesselImage,
    title: "Vessel Operations Excellence",
    category: "Stevedoring",
    description: "Efficient port operations handling large cargo vessels with optimized loading and unloading procedures.",
  },
];

export default function CaseStudiesSection() {
  return (
    <section className="py-20 bg-background">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4" data-testid="text-case-studies-heading">
            Case Studies
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Real-world success stories showcasing our expertise in complex shipping and logistics operations
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {caseStudies.map((study, index) => (
            <CaseStudyCard key={index} {...study} />
          ))}
        </div>

        <div className="text-center">
          <Link href="/case-studies">
            <Button variant="outline" size="lg" data-testid="button-view-all-cases">
              View All Case Studies
            </Button>
          </Link>
        </div>
      </div>
    </section>
  );
}
