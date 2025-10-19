import { Card } from "./ui/card";
import { Badge } from "./ui/badge";
import { Calendar, Users, DollarSign } from "lucide-react";
import { Button } from "./ui/button";

interface TournamentCardProps {
  name: string;
  banner: string;
  game: string;
  date: string;
  teams: number;
  prize: string;
  status: "upcoming" | "live" | "finished";
}

const TournamentCard = ({ name, banner, game, date, teams, prize, status }: TournamentCardProps) => {
  const statusColors = {
    upcoming: "bg-muted text-muted-foreground",
    live: "bg-primary text-primary-foreground animate-pulse",
    finished: "bg-secondary text-secondary-foreground",
  };

  const statusLabels = {
    upcoming: "Em breve",
    live: "AO VIVO",
    finished: "Finalizado",
  };

  return (
    <Card className="group overflow-hidden border-border bg-gradient-card hover:shadow-glow transition-all duration-300">
      <div className="aspect-video relative overflow-hidden bg-muted">
        <img 
          src={banner} 
          alt={name}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <Badge className={`absolute top-3 left-3 ${statusColors[status]}`}>
          {statusLabels[status]}
        </Badge>
      </div>
      <div className="p-4 space-y-4">
        <div>
          <h3 className="font-bold text-lg mb-2 group-hover:text-primary transition-colors">
            {name}
          </h3>
          <Badge variant="secondary" className="text-xs">
            {game}
          </Badge>
        </div>
        <div className="space-y-2 text-sm text-muted-foreground">
          <div className="flex items-center gap-2">
            <Calendar className="w-4 h-4" />
            <span>{date}</span>
          </div>
          <div className="flex items-center gap-2">
            <Users className="w-4 h-4" />
            <span>{teams} times participantes</span>
          </div>
          <div className="flex items-center gap-2">
            <DollarSign className="w-4 h-4" />
            <span className="font-semibold text-accent">{prize}</span>
          </div>
        </div>
        <Button className="w-full" variant={status === "live" ? "default" : "outline"}>
          {status === "live" ? "Assistir Agora" : "Ver Detalhes"}
        </Button>
      </div>
    </Card>
  );
};

export default TournamentCard;
