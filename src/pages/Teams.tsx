import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamCard from "@/components/TeamCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus } from "lucide-react";

const Teams = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [gameFilter, setGameFilter] = useState("all");

  const teams = [
    {
      name: "Thunder Gaming",
      logo: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=400&h=300&fit=crop",
      game: "CS:GO",
      location: "São Paulo",
      members: 7,
      ranking: 1,
    },
    {
      name: "Phoenix Squad",
      logo: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=400&h=300&fit=crop",
      game: "League of Legends",
      location: "Rio de Janeiro",
      members: 8,
      ranking: 2,
    },
    {
      name: "Vortex Elite",
      logo: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400&h=300&fit=crop",
      game: "Valorant",
      location: "Belo Horizonte",
      members: 6,
      ranking: 3,
    },
    {
      name: "Cyber Dragons",
      logo: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=400&h=300&fit=crop",
      game: "Dota 2",
      location: "Curitiba",
      members: 9,
      ranking: 4,
    },
    {
      name: "Storm Raiders",
      logo: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=400&h=300&fit=crop",
      game: "CS:GO",
      location: "Brasília",
      members: 7,
      ranking: 5,
    },
    {
      name: "Nova Knights",
      logo: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=400&h=300&fit=crop",
      game: "Valorant",
      location: "Porto Alegre",
      members: 6,
      ranking: 6,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <div className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Times</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Descubra e acompanhe os melhores times de e-sports do Brasil
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar times..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={gameFilter} onValueChange={setGameFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filtrar por jogo" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todos os jogos</SelectItem>
                <SelectItem value="csgo">CS:GO</SelectItem>
                <SelectItem value="lol">League of Legends</SelectItem>
                <SelectItem value="valorant">Valorant</SelectItem>
                <SelectItem value="dota2">Dota 2</SelectItem>
              </SelectContent>
            </Select>
            <Button variant="default">
              <Plus className="w-4 h-4" />
              Cadastrar Time
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {teams.map((team, index) => (
              <TeamCard key={index} {...team} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Teams;
