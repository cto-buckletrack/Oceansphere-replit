import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, ArrowRight } from "lucide-react";
import { Link } from "wouter";

interface BlogCardProps {
  imageSrc: string;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  slug: string;
}

export default function BlogCard({ imageSrc, category, title, excerpt, date, slug }: BlogCardProps) {
  return (
    <Card className="overflow-hidden hover-elevate transition-all duration-300 group" data-testid={`card-blog-${slug}`}>
      <div className="relative aspect-[16/9] overflow-hidden">
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          data-testid="img-blog"
        />
      </div>
      <CardHeader className="space-y-3">
        <div className="flex items-center justify-between gap-2 flex-wrap">
          <Badge data-testid="badge-blog-category">{category}</Badge>
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground" data-testid="text-blog-date">
            <Calendar className="w-3.5 h-3.5" />
            {date}
          </div>
        </div>
        <h3 className="text-xl font-bold text-foreground line-clamp-2 group-hover:text-primary transition-colors" data-testid="text-blog-title">
          {title}
        </h3>
      </CardHeader>
      <CardContent>
        <p className="text-muted-foreground leading-relaxed line-clamp-3 mb-4" data-testid="text-blog-excerpt">
          {excerpt}
        </p>
        <Link href={`/resources/${slug}`}>
          <Button variant="ghost" size="sm" className="group/btn px-0" data-testid="button-read-more">
            Read More
            <ArrowRight className="ml-2 w-4 h-4 group-hover/btn:translate-x-1 transition-transform" />
          </Button>
        </Link>
      </CardContent>
    </Card>
  );
}
