import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import ArticlePage from "./pages/ArticlePage";
import CategoryPage from "./pages/CategoryPage";
import NotFound from "./pages/NotFound";

// 1. Importa dinamicamente todos os arquivos .json da pasta de artigos
const articleModules = import.meta.glob('./data/articles/*.json', { eager: true });

// 2. Transforma os módulos importados em um objeto de artigos utilizável
const articles = Object.entries(articleModules).reduce((acc, [path, module]) => {
  const slug = path.split('/').pop()?.replace('.json', '');
  if (slug) {
    // Acessa o conteúdo do módulo, que pode estar em 'default' ou diretamente
    const articleContent = (module as any).default || module;
    acc[slug] = articleContent;
  }
  return acc;
}, {} as Record<string, any>);


const queryClient = new QueryClient();

// 3. Passa o objeto 'articles' como propriedade para as páginas que precisam dele
const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index articles={articles} />} />
          
          <Route path="/noticias" element={<CategoryPage articles={articles} />} />
          <Route path="/custo-de-vida" element={<CategoryPage articles={articles} />} />
          <Route path="/comercio-servicos" element={<CategoryPage articles={articles} />} />
          <Route path="/imoveis" element={<CategoryPage articles={articles} />} />
          <Route path="/educacao" element={<CategoryPage articles={articles} />} />
          <Route path="/saude" element={<CategoryPage articles={articles} />} />
          <Route path="/eventos" element={<CategoryPage articles={articles} />} />
          <Route path="/transporte" element={<CategoryPage articles={articles} />} />
          <Route path="/guia" element={<CategoryPage articles={articles} />} />
          
          <Route path="/artigo/:slug" element={<ArticlePage articles={articles} />} />
          
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;