import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TournamentCard from "@/components/TournamentCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Search, Plus } from "lucide-react";

const Tournaments = () => {
  const [searchQuery, setSearchQuery] = useState("");

  const tournaments = [
    {
      name: "Brazilian Championship 2025",
      banner: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=600&h=400&fit=crop",
      game: "CS:GO",
      date: "15-20 Jan 2025",
      teams: 16,
      prize: "R$ 50.000",
      status: "upcoming" as const,
    },
    {
      name: "Liga Nacional LoL",
      banner: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&h=400&fit=crop",
      game: "League of Legends",
      date: "Ao Vivo",
      teams: 10,
      prize: "R$ 100.000",
      status: "live" as const,
    },
    {
      name: "Copa Valorant BR",
      banner: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&h=400&fit=crop",
      game: "Valorant",
      date: "1-5 Fev 2025",
      teams: 12,
      prize: "R$ 75.000",
      status: "upcoming" as const,
    },
    {
      name: "Dota 2 Masters",
      banner: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
      game: "Dota 2",
      date: "25-30 Dez 2024",
      teams: 8,
      prize: "R$ 30.000",
      status: "finished" as const,
    },
    {
      name: "Regional CS:GO Finals",
      banner: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop",
      game: "CS:GO",
      date: "10-15 Dez 2024",
      teams: 16,
      prize: "R$ 40.000",
      status: "finished" as const,
    },
    {
      name: "Pro League Valorant",
      banner: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&h=400&fit=crop",
      game: "Valorant",
      date: "5-10 Jan 2025",
      teams: 10,
      prize: "R$ 60.000",
      status: "upcoming" as const,
    },
  ];

  const upcomingTournaments = tournaments.filter(t => t.status === "upcoming");
  const liveTournaments = tournaments.filter(t => t.status === "live");
  const finishedTournaments = tournaments.filter(t => t.status === "finished");

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <div className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Torneios</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Acompanhe as principais competições de e-sports do Brasil
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar torneios..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button variant="default">
              <Plus className="w-4 h-4" />
              Criar Torneio
            </Button>
          </div>

          <Tabs defaultValue="all" className="space-y-8">
            <TabsList className="w-full md:w-auto">
              <TabsTrigger value="all">Todos</TabsTrigger>
              <TabsTrigger value="live">Ao Vivo</TabsTrigger>
              <TabsTrigger value="upcoming">Próximos</TabsTrigger>
              <TabsTrigger value="finished">Finalizados</TabsTrigger>
            </TabsList>

            <TabsContent value="all" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tournaments.map((tournament, index) => (
                  <TournamentCard key={index} {...tournament} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="live" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {liveTournaments.map((tournament, index) => (
                  <TournamentCard key={index} {...tournament} />
                ))}
              </div>
              {liveTournaments.length === 0 && (
                <div className="text-center py-12 text-muted-foreground">
                  Nenhum torneio ao vivo no momento
                </div>
              )}
            </TabsContent>

            <TabsContent value="upcoming" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {upcomingTournaments.map((tournament, index) => (
                  <TournamentCard key={index} {...tournament} />
                ))}
              </div>
            </TabsContent>

            <TabsContent value="finished" className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {finishedTournaments.map((tournament, index) => (
                  <TournamentCard key={index} {...tournament} />
                ))}
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Tournaments;
