import { useLocation } from "react-router-dom";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Sidebar from "@/components/Sidebar";
import ArticleCard from "@/components/ArticleCard";
import Breadcrumb from "@/components/Breadcrumb";
import AdSpace from "@/components/AdSpace";

interface CategoryConfig {
  name: string;
  description: string;
}

const categories: Record<string, CategoryConfig> = {
  noticias: { name: "Notícias Locais", description: "Fique por dentro das últimas notícias e acontecimentos em Alphaville" },
  "custo-de-vida": { name: "Custo de Vida", description: "Informações sobre custos, preços e economia em Alphaville" },
  "comercio-servicos": { name: "Comércio & Serviços", description: "Guia completo de comércio e serviços disponíveis na região" },
  imoveis: { name: "Imóveis", description: "Mercado imobiliário, dicas de compra, venda e locação" },
  educacao: { name: "Educação", description: "Tudo sobre escolas, cursos e educação em Alphaville" },
  saude: { name: "Saúde", description: "Informações sobre saúde, bem-estar e qualidade de vida" },
  eventos: { name: "Eventos", description: "Agenda cultural, festas e eventos em Alphaville" },
  transporte: { name: "Transporte", description: "Mobilidade urbana, trânsito e transporte na região" },
  guia: { name: "Guia da Região", description: "Guia completo com restaurantes, lazer e atrações de Alphaville" },
};

// A página agora recebe 'articles' como uma propriedade (props)
const CategoryPage = ({ articles }: { articles: Record<string, any> }) => {
  const location = useLocation();
  const categorySlug = location.pathname.replace("/", "");
  const categoryConfig = categories[categorySlug];

  const categoryArticles = Object.values(articles).filter(
    (article) => article.categoryPath === `/${categorySlug}`
  );

  if (!categoryConfig) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header />
        <main className="flex-1 container-portal py-12">
          <h1 className="text-3xl font-bold mb-4">Categoria não encontrada</h1>
          <p>A categoria que você está procurando não existe.</p>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main className="flex-1">
        <div className="bg-card border-b">
          <div className="container-portal py-8">
            <Breadcrumb items={[{ label: categoryConfig.name }]} />
            <h1 className="text-4xl md:text-5xl font-bold mb-4 font-serif">
              {categoryConfig.name}
            </h1>
            <p className="text-lg text-muted-foreground">
              {categoryConfig.description}
            </p>
          </div>
        </div>
        <div className="container-portal py-8">
          <AdSpace variant="banner" className="mb-8" />
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {categoryArticles.length > 0 ? (
                  categoryArticles.map((article, index) => (
                    <ArticleCard key={index} {...article} />
                  ))
                ) : (
                  <p>Não há artigos nesta categoria ainda.</p>
                )}
              </div>
            </div>
            <aside>
              <div className="sticky top-24">
                <Sidebar />
              </div>
            </aside>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoryPage;