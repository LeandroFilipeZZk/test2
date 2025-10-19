import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Users, MapPin } from "lucide-react";

interface TeamCardProps {
  name: string;
  logo: string;
  game: string;
  location: string;
  members: number;
  ranking?: number;
}

const TeamCard = ({ name, logo, game, location, members, ranking }: TeamCardProps) => {
  return (
    <Card className="group overflow-hidden border-border bg-gradient-card hover:shadow-glow transition-all duration-300 cursor-pointer">
      <div className="aspect-video relative overflow-hidden bg-muted">
        <img 
          src={logo} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {ranking && (
          <Badge className="absolute top-3 right-3 bg-primary text-primary-foreground">
            #{ranking}
          </Badge>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <Badge variant="secondary" className="text-xs">
            {game}
          </Badge>
        </div>
        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <div className="flex items-center gap-1">
            <MapPin className="w-4 h-4" />
            <span>{location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Users className="w-4 h-4" />
            <span>{members} membros</span>
          </div>
        </div>
      </div>
    </Card>
  );
};

export default TeamCard;
