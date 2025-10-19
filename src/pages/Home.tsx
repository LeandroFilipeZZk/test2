import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Trophy, Users, Gamepad2, TrendingUp, ArrowRight } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import TeamCard from "@/components/TeamCard";
import TournamentCard from "@/components/TournamentCard";
import NewsCard from "@/components/NewsCard";

const Home = () => {
  const featuredTeams = [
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
  ];

  const upcomingTournaments = [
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
  ];

  const latestNews = [
    {
      title: "Thunder Gaming vence campeonato regional de CS:GO",
      image: "https://images.unsplash.com/photo-1542751371-adc38448a05e?w=600&h=400&fit=crop",
      excerpt: "Em uma final emocionante, Thunder Gaming conquistou o título regional...",
      category: "CS:GO",
      author: "João Silva",
      date: "2 dias atrás",
    },
    {
      title: "Novos talentos surgem no cenário brasileiro de Valorant",
      image: "https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=600&h=400&fit=crop",
      excerpt: "Jogadores jovens estão impressionando nos torneios locais...",
      category: "Valorant",
      author: "Maria Santos",
      date: "3 dias atrás",
    },
    {
      title: "Liga Nacional de LoL anuncia premiação recorde",
      image: "https://images.unsplash.com/photo-1560253023-3ec5d502959f?w=600&h=400&fit=crop",
      excerpt: "A próxima temporada terá a maior premiação da história...",
      category: "League of Legends",
      author: "Carlos Mendes",
      date: "5 dias atrás",
    },
  ];

  const stats = [
    { icon: Users, label: "Times Cadastrados", value: "500+" },
    { icon: Gamepad2, label: "Jogadores Ativos", value: "2.5k+" },
    { icon: Trophy, label: "Torneios Realizados", value: "150+" },
    { icon: TrendingUp, label: "Crescimento Mensal", value: "+25%" },
  ];

  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      
      <main>
        {/* Hero Section */}
        <section className="relative py-24 px-4 overflow-hidden bg-gradient-hero">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1542751371-adc38448a05e?w=1920&h=1080&fit=crop')] bg-cover bg-center opacity-10" />
          <div className="container mx-auto relative z-10">
            <div className="max-w-3xl mx-auto text-center space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border border-border">
                <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                <span className="text-sm font-medium">Plataforma #1 de E-Sports do Brasil</span>
              </div>
              
              <h1 className="text-5xl md:text-7xl font-bold leading-tight">
                Conectando o Mundo do{" "}
                <span className="bg-gradient-primary bg-clip-text text-transparent">
                  E-Sports
                </span>
              </h1>
              
              <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
                A maior plataforma para times, jogadores e torneios de e-sports. 
                Encontre talentos, participe de competições e acompanhe os melhores jogadores.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button variant="hero" size="lg" asChild>
                  <Link to="/times">
                    Explorar Times
                    <ArrowRight className="w-5 h-5" />
                  </Link>
                </Button>
                <Button variant="outline" size="lg" asChild>
                  <Link to="/torneios">Ver Torneios</Link>
                </Button>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 px-4 border-y border-border bg-card">
          <div className="container mx-auto">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center space-y-3">
                  <div className="w-12 h-12 mx-auto rounded-lg bg-gradient-primary flex items-center justify-center shadow-glow">
                    <stat.icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div>
                    <div className="text-3xl font-bold text-primary">{stat.value}</div>
                    <div className="text-sm text-muted-foreground">{stat.label}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Featured Teams */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Times em Destaque</h2>
                <p className="text-muted-foreground">Conheça os melhores times do ranking</p>
              </div>
              <Button variant="ghost" asChild>
                <Link to="/times">
                  Ver Todos
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {featuredTeams.map((team, index) => (
                <TeamCard key={index} {...team} />
              ))}
            </div>
          </div>
        </section>

        {/* Tournaments */}
        <section className="py-20 px-4 bg-card">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Torneios Ativos</h2>
                <p className="text-muted-foreground">Acompanhe as competições ao vivo</p>
              </div>
              <Button variant="ghost" asChild>
                <Link to="/torneios">
                  Ver Todos
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {upcomingTournaments.map((tournament, index) => (
                <TournamentCard key={index} {...tournament} />
              ))}
            </div>
          </div>
        </section>

        {/* Latest News */}
        <section className="py-20 px-4">
          <div className="container mx-auto">
            <div className="flex items-center justify-between mb-10">
              <div>
                <h2 className="text-3xl md:text-4xl font-bold mb-2">Últimas Notícias</h2>
                <p className="text-muted-foreground">Fique por dentro do mundo dos e-sports</p>
              </div>
              <Button variant="ghost" asChild>
                <Link to="/noticias">
                  Ver Todas
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {latestNews.map((news, index) => (
                <NewsCard key={index} {...news} />
              ))}
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 px-4 bg-gradient-hero">
          <div className="container mx-auto max-w-4xl text-center space-y-8">
            <h2 className="text-4xl md:text-5xl font-bold">
              Pronto para Competir?
            </h2>
            <p className="text-xl text-muted-foreground">
              Cadastre seu time, participe de torneios e mostre seu talento para todo o Brasil
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="hero" size="lg">
                Cadastrar Time
              </Button>
              <Button variant="outline" size="lg">
                Entrar em Contato
              </Button>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
