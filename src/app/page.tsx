'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import data from '@/lib/placeholder-images.json';
import { ArrowRight, Box } from 'lucide-react';
import AuthButton from '@/components/auth-button';

const logo = data.placeholderImages.find(p => p.id === 'logo');

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto flex h-16 items-center justify-between">
          <div className="flex items-center gap-3">
            <Box className="h-8 w-8 text-primary" />
            <h1 className="font-headline text-2xl font-bold text-white">
              Hashira3D
            </h1>
          </div>
          <div className="flex items-center gap-4">
             <Button asChild variant="ghost">
                <Link href="/products">
                    Ver Produtos
                </Link>
             </Button>
            <AuthButton />
          </div>
        </div>
      </header>
      <main className="flex flex-1 flex-col items-center justify-center text-center p-4">
        <div className="container mx-auto">
          {logo && (
             <Image
                src={logo.imageUrl}
                alt={logo.description}
                width={200}
                height={200}
                className="mx-auto rounded-full"
                data-ai-hint={logo.imageHint}
              />
          )}
          <h1 className="font-headline text-4xl md:text-6xl font-bold tracking-tight mt-8">
            Bem-vindo à Hashira3D
          </h1>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Explorando o mundo da impressão 3D, uma criação de cada vez.
            Encontre nossas melhores peças e projetos disponíveis em diversas plataformas.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/products">
                Navegar pelo Catálogo
                <ArrowRight className="ml-2" />
              </Link>
            </Button>
          </div>
        </div>
      </main>
      <footer className="py-6 px-4 md:px-8 border-t">
        <div className="container mx-auto text-center text-sm text-muted-foreground">
          © {new Date().getFullYear()} Hashira3D. Todos os direitos reservados.
        </div>
      </footer>
    </div>
  );
}
