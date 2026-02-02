'use client';

import { useState, useMemo } from 'react';
import type { Product } from '@/lib/types';
import { initialProducts } from '@/lib/data';
import Header from '@/components/header';
import ProductCard from '@/components/product-card';
import { Input } from '@/components/ui/input';
import { Search } from 'lucide-react';

export default function ProductsPage() {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [searchTerm, setSearchTerm] = useState('');

  const handleAddProduct = (newProduct: Product) => {
    setProducts((prevProducts) => [newProduct, ...prevProducts]);
  };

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

  return (
    <div className="flex min-h-screen w-full flex-col">
      <Header onAddProduct={handleAddProduct} />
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
              placeholder="Buscar por produtos..."
              className="w-full rounded-lg bg-card pl-10 h-12"
              onChange={(e) => setSearchTerm(e.target.value)}
              value={searchTerm}
            />
          </div>
        </div>

        <div className="container mx-auto grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        {filteredProducts.length === 0 && (
          <div className="container mx-auto text-center py-16">
            <p className="text-muted-foreground">Nenhum produto encontrado. Tente um termo de busca diferente.</p>
          </div>
        )}
      </main>
      <footer className="py-6 px-4 md:px-8 border-t">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
            © {new Date().getFullYear()} Hashira3D. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
