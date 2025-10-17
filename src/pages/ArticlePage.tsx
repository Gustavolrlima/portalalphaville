import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import Breadcrumb from "@/components/Breadcrumb";
import AdSpace from "@/components/AdSpace";
import { Calendar, User, Share2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Article {
  slug: string;
  title: string;
  category: string;
  categoryPath: string;
  date: string;
  author: string;
  image: string;
  content: string[];
  excerpt?: string;
}

// A página agora recebe 'articles' como uma propriedade (props)
const ArticlePage = ({ articles }: { articles: Record<string, Article> }) => {
  const { slug } = useParams<{ slug: string }>();
  const [article, setArticle] = useState<Article | null>(null);

  useEffect(() => {
    if (slug && articles[slug]) {
      setArticle(articles[slug]);
      window.scrollTo(0, 0);
    }
  }, [slug, articles]);

  if (!article) {
    // Renderiza um estado de carregamento ou "não encontrado" enquanto o useEffect roda
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container-portal py-12">
          <h1 className="text-3xl font-bold mb-4">Carregando artigo...</h1>
          <p>Se o artigo não carregar, ele pode não existir.</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />

      <main className="flex-1">
        <div className="container-portal py-6">
          <Breadcrumb
            items={[
              { label: article.category, path: article.categoryPath },
              { label: article.title },
            ]}
          />
        </div>

        <article className="bg-card">
          <div className="container-portal pb-8">
            <header className="mb-8">
              <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-balance font-serif">
                {article.title}
              </h1>
              <div className="flex flex-wrap items-center gap-4 text-sm text-muted-foreground mb-6">
                <span className="text-primary font-semibold text-base">{article.category}</span>
                <span className="flex items-center gap-1">
                  <Calendar className="h-4 w-4" />
                  {article.date}
                </span>
                <span className="flex items-center gap-1">
                  <User className="h-4 w-4" />
                  {article.author}
                </span>
              </div>
              <Button variant="outline" size="sm" className="mb-6">
                <Share2 className="h-4 w-4 mr-2" />
                Compartilhar
              </Button>
              <img
                src={article.image}
                alt={article.title}
                className="w-full h-auto rounded-lg shadow-lg"
              />
            </header>
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2">
                <div className="prose prose-lg max-w-none">
                  {article.content.map((paragraph, index) => (
                    <div key={index}>
                      <p className="mb-6 text-foreground/90 leading-relaxed">
                        {paragraph}
                      </p>
                      {(index === 1 || index === 3) && (
                        <div className="my-8">
                          <AdSpace variant="inline" />
                        </div>
                      )}
                    </div>
                  ))}
                </div>
                <div className="mt-12 pt-8 border-t">
                  <div className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">
                      Publicado em {article.date}
                    </span>
                    <Button variant="outline" size="sm">
                      <Share2 className="h-4 w-4 mr-2" />
                      Compartilhar
                    </Button>
                  </div>
                </div>
              </div>
              <aside className="lg:col-span-1">
                <div className="sticky top-24">
                  <Sidebar />
                </div>
              </aside>
            </div>
          </div>
        </article>
      </main>

      <Footer />
    </div>
  );
};

export default ArticlePage;