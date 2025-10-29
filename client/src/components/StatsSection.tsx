import { Award, Globe, Users, TrendingUp } from "lucide-react";

interface Stat {
  icon: React.ComponentType<{ className?: string }>;
  value: string;
  label: string;
}

const stats: Stat[] = [
  { icon: Award, value: "26+", label: "Years Experience" },
  { icon: Users, value: "100+", label: "Years Combined Expertise" },
  { icon: Globe, value: "Global", label: "Shipping Network" },
  { icon: TrendingUp, value: "24/7", label: "Customer Support" },
];

export default function StatsSection() {
  return (
    <section className="py-16 bg-muted/30">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="text-center" data-testid={`stat-${index}`}>
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center">
                    <Icon className="w-8 h-8 text-primary" />
                  </div>
                </div>
                <div className="font-serif text-4xl font-bold text-foreground mb-2" data-testid={`stat-value-${index}`}>
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground font-medium" data-testid={`stat-label-${index}`}>
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
