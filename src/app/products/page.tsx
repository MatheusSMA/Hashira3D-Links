'use client';

import { useState, useMemo, useEffect } from 'react';
import type { Product } from '@/lib/types';
import { useCollection } from '@/firebase';
import { searchMakerWorld } from '@/app/actions';
import Header from '@/components/header';
import ProductCard from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { Search, Loader2 } from 'lucide-react';
import { QuoteDialog } from '@/components/quote-dialog';

type MakerWorldProduct = {
  id: string;
  name: string;
  productUrl: string;
  imageUrl: string;
}

export default function ProductsPage() {
  const { data: products, loading: productsLoading } = useCollection<Product>('products');
  const [searchTerm, setSearchTerm] = useState('');
  const [isAiSearching, setIsAiSearching] = useState(false);
  const [makerWorldResults, setMakerWorldResults] = useState<MakerWorldProduct[]>([]);
  const [selectedQuoteProduct, setSelectedQuoteProduct] = useState<MakerWorldProduct | null>(null);

  const filteredProducts = useMemo(() => {
    if (!searchTerm) {
      return products;
    }
    return products.filter(
      (product) =>
        product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        product.description.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [products, searchTerm]);

  useEffect(() => {
    const performAiSearch = async () => {
      if (searchTerm && filteredProducts.length === 0 && !productsLoading) {
        setIsAiSearching(true);
        setMakerWorldResults([]);
        const results = await searchMakerWorld(searchTerm);
        setMakerWorldResults(results);
        setIsAiSearching(false);
      } else {
        setMakerWorldResults([]);
      }
    };
    
    const debounce = setTimeout(() => {
        performAiSearch();
    }, 500);

    return () => clearTimeout(debounce);

  }, [searchTerm, filteredProducts, productsLoading]);


  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header />
      <main className="flex flex-1 flex-col gap-4 p-4 md:gap-8 md:p-8">
        <div className="container mx-auto">
          <h1 className="font-headline text-3xl font-bold tracking-tight md:text-4xl">
            Catálogo de Produtos
          </h1>
          <p className="text-muted-foreground mt-2">
            Navegue por todas as nossas criações disponíveis em diferentes marketplaces.
          </p>
        </div>

        <div className="container mx-auto">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input
              type="search"
              placeholder="Buscar por produtos ou pesquisar com IA na MakerWorld..."
              className="w-full rounded-lg bg-card pl-10 h-12"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
            />
          </div>
        </div>

        <div className="container mx-auto">
          { productsLoading ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {[...Array(4)].map((_, i) => (
                <div key={i} className="bg-card p-4 rounded-lg space-y-4">
                  <div className="aspect-video w-full bg-muted rounded-md animate-pulse"></div>
                  <div className="space-y-2">
                    <div className="h-4 w-1/4 bg-muted rounded animate-pulse"></div>
                    <div className="h-6 w-3/4 bg-muted rounded animate-pulse"></div>
                    <div className="h-4 w-full bg-muted rounded animate-pulse"></div>
                    <div className="h-4 w-5/6 bg-muted rounded animate-pulse"></div>
                  </div>
                  <div className="h-10 w-full bg-muted rounded animate-pulse"></div>
                </div>
              ))}
            </div>
          ) : filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : null }

          {isAiSearching && (
             <div className="text-center py-16">
                <Loader2 className="h-8 w-8 animate-spin text-primary mx-auto"/>
                <p className="mt-4 text-muted-foreground">Buscando na MakerWorld com IA...</p>
            </div>
          )}

          {!isAiSearching && makerWorldResults.length > 0 && (
            <div>
              <h2 className="font-headline text-2xl font-bold tracking-tight mt-12 mb-4">Resultados da MakerWorld</h2>
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {makerWorldResults.map((product) => (
                   <ProductCard 
                      key={product.id} 
                      product={{...product, marketplace: 'Outro', description: `Modelo encontrado em MakerWorld.com`}}
                      onClick={() => setSelectedQuoteProduct(product)}
                   />
                ))}
              </div>
            </div>
          )}

          {!productsLoading && !isAiSearching && filteredProducts.length === 0 && makerWorldResults.length === 0 && searchTerm && (
            <div className="container mx-auto text-center py-16">
              <p className="text-muted-foreground">Nenhum produto encontrado para "{searchTerm}".</p>
            </div>
          )}

        </div>
      </main>
      <footer className="py-6 px-4 md:px-8 border-t">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Hashira3D. Todos os direitos reservados.
        </div>
      </footer>
      <QuoteDialog
        product={selectedQuoteProduct}
        open={!!selectedQuoteProduct}
        onOpenChange={(open) => !open && setSelectedQuoteProduct(null)}
      />
    </div>
  );
}
