import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

interface CaseStudyCardProps {
  imageSrc: string;
  title: string;
  category: string;
  description: string;
}

export default function CaseStudyCard({ imageSrc, title, category, description }: CaseStudyCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 group cursor-pointer" data-testid={`card-case-study-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="relative aspect-[16/10] overflow-hidden">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          data-testid="img-case-study"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
      </div>
      <div className="p-6">
        <Badge className="mb-3" data-testid="badge-category">{category}</Badge>
        <h3 className="text-xl font-bold text-foreground mb-2" data-testid="text-case-title">{title}</h3>
        <p className="text-muted-foreground text-sm leading-relaxed" data-testid="text-case-description">
          {description}
        </p>
      </div>
    </Card>
  );
}
