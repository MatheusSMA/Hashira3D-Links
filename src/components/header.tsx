'use client';

import { Box } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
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
            <Link href="/products" className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary">
                Produtos
            </Link>
        </div>
      </div>
    </header>
  );
}
