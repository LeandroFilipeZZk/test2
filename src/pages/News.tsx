import { useState } from "react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import NewsCard from "@/components/NewsCard";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Search } from "lucide-react";

const News = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");

  const news = [
    {
      title: "Thunder Gaming vence campeonato regional de CS:GO",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
      excerpt: "Em uma final emocionante, Thunder Gaming conquistou o título regional após virada espetacular no último mapa. A equipe mostrou grande força mental e estratégia impecável.",
      category: "CS:GO",
      author: "João Silva",
      date: "2 dias atrás",
    },
    {
      title: "Novos talentos surgem no cenário brasileiro de Valorant",
      image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&h=400&fit=crop",
      excerpt: "Jogadores jovens estão impressionando nos torneios locais e chamando atenção de grandes organizações. O futuro do Valorant brasileiro parece promissor.",
      category: "Valorant",
      author: "Maria Santos",
      date: "3 dias atrás",
    },
    {
      title: "Liga Nacional de LoL anuncia premiação recorde",
      image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&h=400&fit=crop",
      excerpt: "A próxima temporada terá a maior premiação da história da competição. Organização também anunciou novos patrocinadores e formato expandido.",
      category: "League of Legends",
      author: "Carlos Mendes",
      date: "5 dias atrás",
    },
    {
      title: "Phoenix Squad fecha parceria com grande marca",
      image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?w=600&h=400&fit=crop",
      excerpt: "Time de LoL anuncia patrocínio milionário e planeja expandir para outras modalidades. Investimento permitirá contratação de novos jogadores.",
      category: "League of Legends",
      author: "Ana Costa",
      date: "1 semana atrás",
    },
    {
      title: "Dota 2: Cyber Dragons conquista vaga em torneio internacional",
      image: "https://images.unsplash.com/photo-1552820728-8b83bb6b773f?w=600&h=400&fit=crop",
      excerpt: "Após vitória convincente no regional, equipe brasileira garante presença em competição mundial. Torcida brasileira comemora classificação histórica.",
      category: "Dota 2",
      author: "Pedro Lima",
      date: "1 semana atrás",
    },
    {
      title: "Guia: Como se tornar um jogador profissional de e-sports",
      image: "https://images.unsplash.com/photo-1511882150382-421056c89033?w=600&h=400&fit=crop",
      excerpt: "Especialistas compartilham dicas essenciais para quem deseja seguir carreira nos e-sports. Confira o caminho para profissionalização.",
      category: "Guias",
      author: "Roberto Ferreira",
      date: "2 semanas atrás",
    },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main className="flex-1">
        <div className="bg-gradient-hero border-b border-border">
          <div className="container mx-auto px-4 py-16">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Notícias</h1>
            <p className="text-xl text-muted-foreground max-w-2xl">
              Fique por dentro das últimas novidades do mundo dos e-sports
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-10">
          <div className="flex flex-col md:flex-row gap-4 mb-8">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Buscar notícias..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Select value={categoryFilter} onValueChange={setCategoryFilter}>
              <SelectTrigger className="w-full md:w-[200px]">
                <SelectValue placeholder="Filtrar por categoria" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">Todas as categorias</SelectItem>
                <SelectItem value="csgo">CS:GO</SelectItem>
                <SelectItem value="lol">League of Legends</SelectItem>
                <SelectItem value="valorant">Valorant</SelectItem>
                <SelectItem value="dota2">Dota 2</SelectItem>
                <SelectItem value="guias">Guias</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {news.map((item, index) => (
              <NewsCard key={index} {...item} />
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default News;
