'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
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
import { handleGenerateImage } from '@/app/actions';
import { useToast } from '@/hooks/use-toast';
import type { Marketplace, Product } from '@/lib/types';
import { Loader2, Wand2 } from 'lucide-react';
import Image from 'next/image';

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

type AddProductDialogProps = {
  children: React.ReactNode;
  onAddProduct: (product: Product) => void;
};

export function AddProductDialog({ children, onAddProduct }: AddProductDialogProps) {
  const [open, setOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      productUrl: '',
      name: '',
      description: '',
      imageUrl: '',
    },
  });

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
      form.setValue('imageUrl', ''); // Clear manual image URL
      toast({
        title: 'Imagem Gerada!',
        description: 'Uma nova imagem foi criada para o seu produto.',
      });
    }
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    const newProduct: Product = {
      id: new Date().getTime().toString(),
      ...values,
      imageUrl: generatedImage || values.imageUrl,
    };
    onAddProduct(newProduct);
    toast({
      title: 'Produto Adicionado!',
      description: `${values.name} foi adicionado ao seu catálogo.`,
    });
    form.reset();
    setGeneratedImage(null);
    setOpen(false);
  }

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>{children}</DialogTrigger>
      <DialogContent className="sm:max-w-[525px]">
        <DialogHeader>
          <DialogTitle>Adicionar um Novo Produto</DialogTitle>
          <DialogDescription>
            Insira os detalhes do seu produto. Você pode vincular a uma imagem existente ou gerar uma com IA.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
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
             <div className="grid grid-cols-2 gap-4">
               <FormField
                  control={form.control}
                  name="productUrl"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>URL do Produto</FormLabel>
                      <FormControl>
                        <Input placeholder="https://..." {...field} />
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
            </div>
            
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
                          setGeneratedImage(null);
                        }}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <div className="relative flex items-center justify-center text-xs text-muted-foreground my-2">
                <div className="absolute inset-x-0 h-px bg-border"></div>
                <span className="relative bg-background px-2">Ou</span>
              </div>
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                <Wand2 className="mr-2 h-4 w-4" />
                {isGenerating ? 'Gerando...' : 'Gerar com IA'}
              </Button>
            </div>

            <DialogFooter>
              <Button type="submit">Adicionar Produto</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
