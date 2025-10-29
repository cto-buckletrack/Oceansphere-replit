import { Button } from "@/components/ui/button";
import { ArrowRight, Ship } from "lucide-react";
import { Link } from "wouter";

interface HeroProps {
  backgroundImage: string;
  title: string;
  subtitle: string;
  primaryCTA?: { text: string; href: string };
  secondaryCTA?: { text: string; href: string };
}

export default function Hero({ backgroundImage, title, subtitle, primaryCTA, secondaryCTA }: HeroProps) {
  return (
    <section className="relative h-[85vh] flex items-center justify-center overflow-hidden">
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: `url(${backgroundImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/50 to-black/30" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 text-center">
        <div className="flex items-center justify-center mb-6">
          <Ship className="w-12 h-12 text-primary-foreground" />
        </div>
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white mb-6 max-w-4xl mx-auto leading-tight" data-testid="text-hero-title">
          {title}
        </h1>
        <p className="text-lg md:text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed" data-testid="text-hero-subtitle">
          {subtitle}
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          {primaryCTA && (
            <Link href={primaryCTA.href}>
              <Button size="lg" className="bg-primary/90 backdrop-blur-sm border border-primary-border hover:bg-primary" data-testid="button-hero-primary">
                {primaryCTA.text}
                <ArrowRight className="ml-2 w-4 h-4" />
              </Button>
            </Link>
          )}
          {secondaryCTA && (
            <Link href={secondaryCTA.href}>
              <Button size="lg" variant="outline" className="bg-white/10 backdrop-blur-md border-white/30 text-white hover:bg-white/20" data-testid="button-hero-secondary">
                {secondaryCTA.text}
              </Button>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
