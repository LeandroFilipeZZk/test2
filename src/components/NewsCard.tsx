import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, User } from "lucide-react";

interface NewsCardProps {
  title: string;
  image: string;
  excerpt: string;
  category: string;
  author: string;
  date: string;
}

const NewsCard = ({ title, image, excerpt, category, author, date }: NewsCardProps) => {
  return (
    <Card className="group overflow-hidden border-border bg-gradient-card hover:shadow-glow transition-all duration-300 cursor-pointer">
      <div className="aspect-video relative overflow-hidden bg-muted">
        <img 
          src={image} 
          alt={title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <Badge className="absolute top-3 left-3 bg-primary text-primary-foreground">
          {category}
        </Badge>
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-bold text-lg line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>
        <p className="text-sm text-muted-foreground line-clamp-2">
          {excerpt}
        </p>
        <div className="flex items-center justify-between text-xs text-muted-foreground pt-2 border-t border-border">
          <div className="flex items-center gap-1">
            <User className="w-3 h-3" />
            <span>{author}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3" />
            <span>{date}</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default NewsCard;
