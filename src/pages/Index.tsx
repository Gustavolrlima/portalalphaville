import { Link } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import ArticleCard from "@/components/ArticleCard";
import AdSpace from "@/components/AdSpace";
import { Button } from "@/components/ui/button";
import { TrendingUp } from "lucide-react";

// A página agora recebe 'articles' como uma propriedade (props)
const Index = ({ articles }: { articles: Record<string, any> }) => {
  const articlesList = Object.values(articles);

  const featuredArticle = articlesList.find(
    (a) => a.slug === "alphaville-ranking-qualidade-vida"
  ) || articlesList[0]; // Pega o primeiro artigo se o de destaque não for encontrado

  const topArticles = articlesList
    .filter((a) => a.slug !== featuredArticle.slug)
    .slice(0, 2);

  const recentArticles = articlesList
    .filter((a) => a.slug !== featuredArticle.slug && !topArticles.find(top => top.slug === a.slug))
    .slice(0, 6); // Pega 6 artigos recentes que não sejam o destaque nem os principais

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container-portal py-4">
          <AdSpace variant="banner" />
        </div>

        <section className="bg-card border-y">
          <div className="container-portal py-8">
            <div className="flex items-center gap-2 mb-6">
              <TrendingUp className="h-5 w-5 text-primary" />
              <h2 className="text-2xl font-bold font-serif">Destaque</h2>
            </div>
            {featuredArticle && <ArticleCard {...featuredArticle} featured />}
          </div>
        </section>

        <div className="container-portal py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-8">
              <section>
                <h2 className="text-2xl font-bold font-serif mb-6 pb-2 border-b-2 border-primary">
                  Principais Notícias
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {topArticles.map((article, index) => (
                    <ArticleCard key={index} {...article} />
                  ))}
                </div>
              </section>

              <AdSpace variant="inline" />

              <section>
                <h2 className="text-2xl font-bold font-serif mb-6 pb-2 border-b-2 border-primary">
                  Últimas Publicações
                </h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {recentArticles.map((article, index) => (
                    <ArticleCard key={index} {...article} />
                  ))}
                </div>
              </section>

              <div className="text-center py-8">
                <Button asChild variant="outline" size="lg">
                  <Link to="/noticias">Ver Todas as Notícias</Link>
                </Button>
              </div>
            </div>

            <div>
              <div className="sticky top-24">
                <Sidebar />
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default Index;