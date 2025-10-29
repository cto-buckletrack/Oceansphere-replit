import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface AboutSectionProps {
  imageSrc: string;
}

export default function AboutSection({ imageSrc }: AboutSectionProps) {
  return (
    <section className="py-20 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6" data-testid="text-about-heading">
              About OceanSphere
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              OceanSphere specialises in Shipping Agency, Liner/NVOCC operations, and end-to-end shipping and logistics services designed to move your business forward. With years of industry expertise, we provide tailored, efficient, and reliable shipping solutions worldwide.
            </p>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Our commitment to operational excellence, customer satisfaction, and global reach makes us a trusted partner in international trade and logistics. From local deliveries to international freight, we provide seamless, efficient solutions.
            </p>
            <div className="mb-8">
              <h3 className="text-xl font-bold text-foreground mb-3">Industry Leadership</h3>
              <p className="text-muted-foreground leading-relaxed">
                Led by industry veteran Feroz, with over 26 years of rich experience in Projects, ODCs, NVOCC, RORO, and Break Bulk movements. Our team brings 100+ years of combined expertise from advisors who have shaped the global shipping industry.
              </p>
            </div>
            <Link href="/about">
              <Button data-testid="button-learn-about">
                Learn More About Us
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          </div>

          <div className="relative">
            <div className="aspect-[4/5] rounded-lg overflow-hidden">
              <img
                src={imageSrc}
                alt="OceanSphere Leadership"
                className="w-full h-full object-cover"
                data-testid="img-about"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-primary text-primary-foreground p-6 rounded-lg shadow-lg max-w-xs">
              <div className="font-serif text-4xl font-bold mb-1">100+</div>
              <div className="text-sm">Years Combined Industry Experience</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
