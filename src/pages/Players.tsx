import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import PlayerCard from "@/components/PlayerCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search, Plus } from "lucide-react";

const Players = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [gameFilter, setGameFilter] = useState("all");

  const players = [
    {
      name: "Gabriel Santos",
      avatar: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&h=400&fit=crop",
      nickname: "Thunder",
      team: "Thunder Gaming",
      game: "CS:GO",
      role: "AWPer",
      achievements: 5,
    },
    {
      name: "Lucas Oliveira",
      avatar: "https://images.unsplash.com/photo-1527980965255-d3b416303d12?w=400&h=400&fit=crop",
      nickname: "Phoenix",
      team: "Phoenix Squad",
      game: "League of Legends",
      role: "Mid Laner",
      achievements: 8,
    },
    {
      name: "Rafael Costa",
      avatar: "https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&h=400&fit=crop",
      nickname: "Vortex",
      team: "Vortex Elite",
      game: "Valorant",
      role: "Duelist",
      achievements: 3,
    },
    {
      name: "Felipe Alves",
      avatar: "https://images.unsplash.com/photo-1570295999919-56ceb5ecca61?w=400&h=400&fit=crop",
      nickname: "Dragon",
      team: "Cyber Dragons",
      game: "Dota 2",
      role: "Carry",
      achievements: 6,
    },
    {
      name: "Pedro Mendes",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop",
      nickname: "Storm",
      team: "Storm Raiders",
      game: "CS:GO",
      role: "Entry Fragger",
      achievements: 4,
    },
    {
      name: "Matheus Silva",
      avatar: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop",
      nickname: "Nova",
      team: "Nova Knights",
      game: "Valorant",
      role: "Controller",
      achievements: 2,
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <div className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Jogadores</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Conheça os melhores jogadores profissionais de e-sports
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar jogadores..."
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
              Cadastrar Perfil
            </Button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {players.map((player, index) => (
              <PlayerCard key={index} {...player} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Players;
