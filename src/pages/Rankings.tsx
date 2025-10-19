import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Trophy, TrendingUp, TrendingDown, Minus } from "lucide-react";

const Rankings = () => {
  const teamsRanking = [
    { position: 1, name: "Thunder Gaming", game: "CS:GO", points: 1250, trend: "up", change: "+2" },
    { position: 2, name: "Phoenix Squad", game: "League of Legends", points: 1180, trend: "down", change: "-1" },
    { position: 3, name: "Vortex Elite", game: "Valorant", points: 1150, trend: "up", change: "+3" },
    { position: 4, name: "Cyber Dragons", game: "Dota 2", points: 1100, trend: "same", change: "0" },
    { position: 5, name: "Storm Raiders", game: "CS:GO", points: 1050, trend: "up", change: "+1" },
    { position: 6, name: "Nova Knights", game: "Valorant", points: 1020, trend: "down", change: "-3" },
    { position: 7, name: "Alpha Wolves", game: "League of Legends", points: 980, trend: "same", change: "0" },
    { position: 8, name: "Titan Force", game: "Dota 2", points: 950, trend: "up", change: "+2" },
    { position: 9, name: "Shadow Clan", game: "CS:GO", points: 920, trend: "down", change: "-2" },
    { position: 10, name: "Elite Squad", game: "Valorant", points: 900, trend: "same", change: "0" },
  ];

  const playersRanking = [
    { position: 1, name: "Thunder", realName: "Gabriel Santos", team: "Thunder Gaming", game: "CS:GO", rating: 1.35, trend: "up" },
    { position: 2, name: "Phoenix", realName: "Lucas Oliveira", team: "Phoenix Squad", game: "LoL", rating: 1.32, trend: "same" },
    { position: 3, name: "Vortex", realName: "Rafael Costa", team: "Vortex Elite", game: "Valorant", rating: 1.28, trend: "up" },
    { position: 4, name: "Dragon", realName: "Felipe Alves", team: "Cyber Dragons", game: "Dota 2", rating: 1.25, trend: "down" },
    { position: 5, name: "Storm", realName: "Pedro Mendes", team: "Storm Raiders", game: "CS:GO", rating: 1.22, trend: "up" },
    { position: 6, name: "Nova", realName: "Matheus Silva", team: "Nova Knights", game: "Valorant", rating: 1.20, trend: "same" },
    { position: 7, name: "Alpha", realName: "Ricardo Souza", team: "Alpha Wolves", game: "LoL", rating: 1.18, trend: "down" },
    { position: 8, name: "Titan", realName: "Bruno Costa", team: "Titan Force", game: "Dota 2", rating: 1.15, trend: "up" },
    { position: 9, name: "Shadow", realName: "Diego Martins", team: "Shadow Clan", game: "CS:GO", rating: 1.12, trend: "down" },
    { position: 10, name: "Elite", realName: "André Rocha", team: "Elite Squad", game: "Valorant", rating: 1.10, trend: "same" },
  ];

  const TrendIcon = ({ trend }: { trend: string }) => {
    if (trend === "up") return <TrendingUp className="w-4 h-4 text-green-500" />;
    if (trend === "down") return <TrendingDown className="w-4 h-4 text-red-500" />;
    return <Minus className="w-4 h-4 text-muted-foreground" />;
  };

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <div className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Rankings</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Acompanhe os rankings oficiais de times e jogadores
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-10">
          <Tabs defaultValue="teams" className="space-y-8">
            <TabsList className="w-full md:w-auto">
              <TabsTrigger value="teams">Times</TabsTrigger>
              <TabsTrigger value="players">Jogadores</TabsTrigger>
            </TabsList>

            <TabsContent value="teams" className="space-y-6">
              <Card className="p-6 bg-gradient-card border-border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-semibold">Posição</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Time</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Jogo</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Pontos</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Mudança</th>
                      </tr>
                    </thead>
                    <tbody>
                      {teamsRanking.map((team) => (
                        <tr key={team.position} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              {team.position <= 3 && (
                                <Trophy className={`w-5 h-5 ${
                                  team.position === 1 ? "text-yellow-500" :
                                  team.position === 2 ? "text-gray-400" :
                                  "text-amber-700"
                                }`} />
                              )}
                              <span className="font-bold">{team.position}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4 font-semibold">{team.name}</td>
                          <td className="py-4 px-4">
                            <Badge variant="secondary">{team.game}</Badge>
                          </td>
                          <td className="py-4 px-4 font-medium text-accent">{team.points}</td>
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              <TrendIcon trend={team.trend} />
                              <span className={`text-sm ${
                                team.trend === "up" ? "text-green-500" :
                                team.trend === "down" ? "text-red-500" :
                                "text-muted-foreground"
                              }`}>
                                {team.change}
                              </span>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>

            <TabsContent value="players" className="space-y-6">
              <Card className="p-6 bg-gradient-card border-border">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 text-sm font-semibold">Posição</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Jogador</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Time</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Jogo</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Rating</th>
                        <th className="text-left py-3 px-4 text-sm font-semibold">Tendência</th>
                      </tr>
                    </thead>
                    <tbody>
                      {playersRanking.map((player) => (
                        <tr key={player.position} className="border-b border-border/50 hover:bg-muted/50 transition-colors">
                          <td className="py-4 px-4">
                            <div className="flex items-center gap-2">
                              {player.position <= 3 && (
                                <Trophy className={`w-5 h-5 ${
                                  player.position === 1 ? "text-yellow-500" :
                                  player.position === 2 ? "text-gray-400" :
                                  "text-amber-700"
                                }`} />
                              )}
                              <span className="font-bold">{player.position}</span>
                            </div>
                          </td>
                          <td className="py-4 px-4">
                            <div>
                              <div className="font-semibold">{player.name}</div>
                              <div className="text-sm text-muted-foreground">{player.realName}</div>
                            </div>
                          </td>
                          <td className="py-4 px-4 text-sm">{player.team}</td>
                          <td className="py-4 px-4">
                            <Badge variant="secondary">{player.game}</Badge>
                          </td>
                          <td className="py-4 px-4 font-medium text-accent">{player.rating}</td>
                          <td className="py-4 px-4">
                            <TrendIcon trend={player.trend} />
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Rankings;
