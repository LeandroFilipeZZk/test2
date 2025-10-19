import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Trophy, Target } from "lucide-react";

interface PlayerCardProps {
  name: string;
  avatar: string;
  nickname: string;
  team: string;
  game: string;
  role: string;
  achievements?: number;
}

const PlayerCard = ({ name, avatar, nickname, team, game, role, achievements }: PlayerCardProps) => {
  return (
    <Card className="group overflow-hidden border-border bg-gradient-card hover:shadow-glow transition-all duration-300 cursor-pointer">
      <div className="aspect-square relative overflow-hidden bg-muted">
        <img 
          src={avatar} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        {achievements && achievements > 0 && (
          <div className="absolute top-3 right-3 flex items-center gap-1 bg-primary/90 text-primary-foreground px-2 py-1 rounded-md text-xs font-semibold">
            <Trophy className="w-3 h-3" />
            {achievements}
          </div>
        )}
      </div>
      <div className="p-4 space-y-3">
        <div>
          <h3 className="font-bold text-lg mb-1 group-hover:text-primary transition-colors">
            {nickname}
          </h3>
          <p className="text-sm text-muted-foreground">{name}</p>
        </div>
        <div className="flex items-center gap-2">
          <Badge variant="secondary" className="text-xs">
            {game}
          </Badge>
          <Badge variant="outline" className="text-xs">
            <Target className="w-3 h-3 mr-1" />
            {role}
          </Badge>
        </div>
        <p className="text-sm font-medium text-accent">{team}</p>
      </div>
    </Card>
  );
};

export default PlayerCard;
