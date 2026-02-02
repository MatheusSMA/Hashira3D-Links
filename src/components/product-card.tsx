'use client';

import Image from 'next/image';
import type { Product } from '@/lib/types';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { ArrowUpRight, ImageIcon } from 'lucide-react';

type ProductCardProps = {
  product: Product;
  onClick?: () => void;
};

export default function ProductCard({ product, onClick }: ProductCardProps) {
  const marketplaceColorMap = {
    'Mercado Livre': 'bg-yellow-400/20 text-yellow-300 border-yellow-400/30',
    Shopee: 'bg-orange-500/20 text-orange-400 border-orange-500/30',
    'TikTok Shop': 'bg-pink-500/20 text-pink-400 border-pink-500/30',
    Temu: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
    Outro: 'bg-gray-500/20 text-gray-400 border-gray-500/30',
  };

  const cardClasses = "flex flex-col h-full overflow-hidden transition-all duration-300 ease-in-out hover:scale-105 hover:shadow-lg hover:shadow-primary/10 border-border/80";

  const cardContent = (
      <>
        <CardHeader className="p-0">
            <div className="relative aspect-video w-full">
            {product.imageUrl ? (
                <Image
                src={product.imageUrl}
                alt={product.name}
                fill
                className="object-cover"
                data-ai-hint={product.imageHint || ''}
                />
            ) : (
                <div className="w-full h-full bg-muted flex items-center justify-center">
                <ImageIcon className="w-12 h-12 text-muted-foreground/50" />
                </div>
            )}
            </div>
        </CardHeader>
        <CardContent className="flex-grow p-4">
            <Badge
            variant="outline"
            className={`mb-2 ${marketplaceColorMap[product.marketplace]}`}
            >
            {product.marketplace}
            </Badge>
            <CardTitle className="font-headline text-lg leading-tight">
            {product.name}
            </CardTitle>
            <p className="mt-2 text-sm text-muted-foreground line-clamp-3">
            {product.description}
            </p>
        </CardContent>
        <CardFooter className="p-4 pt-0">
            <Button asChild className="w-full" variant={onClick ? 'default' : 'outline'}>
                {onClick ? (
                    // This div is needed because onClick is not a valid prop for 'a' tag with asChild
                    <div className='w-full text-center'>
                        Pedir Orçamento
                    </div>
                ) : (
                    <a href={product.productUrl} target="_blank" rel="noopener noreferrer">
                        Ver no {product.marketplace}
                        <ArrowUpRight className="ml-2 h-4 w-4" />
                    </a>
                )}
            </Button>
        </CardFooter>
      </>
  );

  if (onClick) {
    return (
        <Card className={`${cardClasses} cursor-pointer`} onClick={onClick}>
            {cardContent}
        </Card>
    );
  }

  return (
    <Card className={cardClasses}>
        {cardContent}
    </Card>
  );
}
