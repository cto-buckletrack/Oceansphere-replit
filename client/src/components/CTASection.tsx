import { Button } from "@/components/ui/button";
import { ArrowRight, Phone } from "lucide-react";
import { Link } from "wouter";

interface CTASectionProps {
  title: string;
  description: string;
  primaryCTA?: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
}

export default function CTASection({ 
  title, 
  description, 
  primaryCTA = { text: "Request Quote", href: "/enquiry" },
  secondaryCTA = { text: "Contact Us", href: "/contact" }
}: CTASectionProps) {
  return (
    <section className="py-20 bg-gradient-to-r from-primary via-[#E16F7C] to-[#00A8CC]">
      <div className="max-w-4xl mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4" data-testid="text-cta-title">
          {title}
        </h2>
        <p className="text-lg text-primary-foreground/90 mb-8 leading-relaxed" data-testid="text-cta-description">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {primaryCTA && (
            <Link href={primaryCTA.href}>
              <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90 font-semibold" data-testid="button-cta-primary">
                {primaryCTA.text}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          )}
          {secondaryCTA && (
            <Link href={secondaryCTA.href}>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20 font-semibold" data-testid="button-cta-secondary">
                <Phone className="mr-2 w-4 h-4" />
                {secondaryCTA.text}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
