'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { handleGenerateImage, fetchProductDetails } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { Marketplace, Product } from '@/lib/types';
import { Loader2, Wand2, ArrowLeft, Box, Import } from 'lucide-react';
import Image from 'next/image';
import { useFirestore } from '@/firebase';
import { addDoc, collection } from 'firebase/firestore';
import { errorEmitter } from '@/firebase/error-emitter';
import { FirestorePermissionError } from '@/firebase/errors';

const marketplaceValues: Marketplace[] = [
  'Mercado Livre',
  'Shopee',
  'TikTok Shop',
  'Temu',
  'Outro',
];

const formSchema = z.object({
  productUrl: z.string().url({ message: 'Por favor, insira uma URL válida.' }),
  name: z.string().min(3, { message: 'O nome do produto deve ter pelo menos 3 caracteres.' }),
  description: z.string().min(10, { message: 'A descrição deve ter pelo menos 10 caracteres.' }),
  marketplace: z.enum(['Mercado Livre', 'Shopee', 'TikTok Shop', 'Temu', 'Outro']),
  imageUrl: z.string().url().optional().or(z.literal('')),
});

export default function AdminPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const [isFetchingDetails, setIsFetchingDetails] = useState(false);
  const { toast } = useToast();
  const firestore = useFirestore();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productUrl: '',
      name: '',
      description: '',
      imageUrl: '',
    },
  });

  const handleFetchDetails = async () => {
    const productUrl = form.getValues('productUrl');
    if (!productUrl || !productUrl.startsWith('http')) {
      form.setError('productUrl', {
        type: 'manual',
        message: 'Por favor, insira uma URL válida.',
      });
      return;
    }

    setIsFetchingDetails(true);
    const result = await fetchProductDetails(productUrl);
    setIsFetchingDetails(false);

    if (result.success) {
      form.setValue('name', result.name || '');
      form.setValue('description', result.description || '');
      form.setValue('imageUrl', result.imageUrl || '');
      setGeneratedImage(null);
      toast({
        title: 'Detalhes Importados!',
        description: 'Os campos do produto foram preenchidos.',
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Falha ao Importar',
        description: result.error,
      });
    }
  };

  const handleGenerate = async () => {
    const description = form.getValues('description');
    if (!description || description.length < 10) {
      form.setError('description', {
        type: 'manual',
        message: 'É necessária uma descrição de pelo menos 10 caracteres para gerar uma imagem.',
      });
      return;
    }

    setIsGenerating(true);
    setGeneratedImage(null);
    const result = await handleGenerateImage(description);
    setIsGenerating(false);

    if (result.error) {
      toast({
        variant: 'destructive',
        title: 'Falha na Geração da Imagem',
        description: result.error,
      });
    } else if (result.imageDataUri) {
      setGeneratedImage(result.imageDataUri);
      form.setValue('imageUrl', result.imageDataUri);
      toast({
        title: 'Imagem Gerada!',
        description: 'Uma nova imagem foi criada para o seu produto.',
      });
    }
  };

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsSubmitting(true);
    if (!firestore) {
      toast({
        variant: 'destructive',
        title: 'Erro de Configuração',
        description: 'O Firestore não foi inicializado corretamente.',
      });
      setIsSubmitting(false);
      return;
    }

    const newProductData = {
      ...values,
      imageUrl: generatedImage || values.imageUrl || '',
      createdAt: new Date(),
    };

    addDoc(collection(firestore, 'products'), newProductData)
      .then((docRef) => {
        toast({
          title: 'Produto Adicionado!',
          description: `${values.name} foi adicionado ao seu catálogo.`,
        });
        form.reset();
        setGeneratedImage(null);
      })
      .catch((error) => {
        const permissionError = new FirestorePermissionError({
          path: 'products',
          operation: 'create',
          requestResourceData: newProductData,
        });
        errorEmitter.emit('permission-error', permissionError);
      })
      .finally(() => {
        setIsSubmitting(false);
      });
  }

  return (
    <div className="flex min-h-screen flex-col items-center bg-background p-4">
       <div className="w-full max-w-2xl">
        <header className="mb-8">
            <Button asChild variant="ghost" className="mb-4">
                <Link href="/products">
                    <ArrowLeft className="mr-2 h-4 w-4" />
                    Voltar para o Catálogo
                </Link>
            </Button>
            <div className="flex items-center gap-3">
                <Box className="h-10 w-10 text-primary" />
                <h1 className="font-headline text-3xl font-bold text-white">
                    Adicionar Produto
                </h1>
            </div>
            <p className="text-muted-foreground mt-2">
                Use este formulário para adicionar um novo produto ao seu catálogo público.
            </p>
        </header>
    
        <main className="w-full max-w-2xl bg-card p-6 rounded-lg border">
            <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <div className="space-y-2">
                    <FormLabel htmlFor="productUrl">Importar da URL</FormLabel>
                    <div className="flex items-start gap-2">
                         <FormField
                            control={form.control}
                            name="productUrl"
                            render={({ field }) => (
                                <FormItem className="w-full !space-y-1">
                                    <FormControl>
                                        <Input id="productUrl" placeholder="https://shopee.com.br/produto/..." {...field} />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                        <Button type="button" variant="secondary" onClick={handleFetchDetails} disabled={isFetchingDetails}>
                            {isFetchingDetails ? <Loader2 className="mr-2 h-4 w-4 animate-spin" /> : <Import className="mr-2 h-4 w-4" />}
                            Importar
                        </Button>
                    </div>
                    <p className="text-xs text-muted-foreground">Cole um link de um marketplace suportado para preencher os dados automaticamente.</p>
                </div>
                
                <div className="relative flex items-center justify-center text-xs text-muted-foreground">
                    <div className="absolute inset-x-0 h-px bg-border"></div>
                    <span className="relative bg-card px-2">Ou preencha manualmente</span>
                </div>

                <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Nome do Produto</FormLabel>
                    <FormControl>
                        <Input placeholder="ex: Flexi-Rex" {...field} />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Descrição</FormLabel>
                    <FormControl>
                        <Textarea
                        placeholder="Descreva seu produto. Isso será usado para a geração de imagens por IA."
                        {...field}
                        />
                    </FormControl>
                    <FormMessage />
                    </FormItem>
                )}
                />
                
                <FormField
                control={form.control}
                name="marketplace"
                render={({ field }) => (
                    <FormItem>
                    <FormLabel>Marketplace</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                        <SelectTrigger>
                            <SelectValue placeholder="Selecione um marketplace" />
                        </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                        {marketplaceValues.map((value) => (
                            <SelectItem key={value} value={value}>
                            {value}
                            </SelectItem>
                        ))}
                        </SelectContent>
                    </Select>
                    <FormMessage />
                    </FormItem>
                )}
                />
                
                <div className="space-y-2">
                <FormLabel>Imagem do Produto</FormLabel>
                { (generatedImage || form.getValues('imageUrl')) && !isGenerating &&
                    <div className="relative aspect-video w-full overflow-hidden rounded-md border">
                        <Image
                        src={generatedImage || form.getValues('imageUrl') || ''}
                        alt="Product preview"
                        fill
                        className="object-cover"
                        />
                    </div>
                }
                {isGenerating && (
                    <div className="aspect-video w-full flex flex-col items-center justify-center rounded-md border bg-muted">
                        <Loader2 className="h-8 w-8 animate-spin text-primary"/>
                        <p className="mt-2 text-sm text-muted-foreground">Gerando imagem...</p>
                    </div>
                )}
                <FormField
                    control={form.control}
                    name="imageUrl"
                    render={({ field }) => (
                    <FormItem>
                        <FormControl>
                        <Input
                            placeholder="Cole o URL da imagem aqui"
                            {...field}
                            onChange={(e) => {
                                field.onChange(e);
                                if (generatedImage) setGeneratedImage(null);
                                if (form.getValues('imageUrl')) form.setValue('imageUrl', e.target.value);
                            }}
                        />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />
                <div className="relative flex items-center justify-center text-xs text-muted-foreground my-2">
                    <div className="absolute inset-x-0 h-px bg-border"></div>
                    <span className="relative bg-card px-2">Ou</span>
                </div>
                <Button
                    type="button"
                    variant="secondary"
                    className="w-full"
                    onClick={handleGenerate}
                    disabled={isGenerating || isSubmitting || isFetchingDetails}
                >
                    <Wand2 className="mr-2 h-4 w-4" />
                    {isGenerating ? 'Gerando...' : 'Gerar com IA'}
                </Button>
                </div>

                <div className="pt-4">
                    <Button type="submit" className="w-full" size="lg" disabled={isSubmitting || isGenerating || isFetchingDetails}>
                        {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                        {isSubmitting ? 'Adicionando...' : 'Adicionar Produto ao Catálogo'}
                    </Button>
                </div>
            </form>
            </Form>
        </main>
      </div>
    </div>
  );
}
