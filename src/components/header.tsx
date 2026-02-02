import { Box, PlusCircle } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { AddProductDialog } from '@/components/add-product-dialog';
import type { Product } from '@/lib/types';
import Link from 'next/link';

type HeaderProps = {
  onAddProduct: (product: Product) => void;
};

export default function Header({ onAddProduct }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between">
        <Link href="/" className="flex items-center gap-3">
          <Box className="h-8 w-8 text-primary" />
          <h1 className="font-headline text-2xl font-bold text-white">
            Hashira3D
          </h1>
        </Link>
        <div className="flex items-center gap-2">
          <AddProductDialog onAddProduct={onAddProduct}>
            <Button>
              <PlusCircle className="mr-2 h-4 w-4" />
              Adicionar Produto
            </Button>
          </AddProductDialog>
           <Button variant="outline" disabled>Importar Catálogo</Button>
        </div>
      </div>
    </header>
  );
}
