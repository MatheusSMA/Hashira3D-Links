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
  'Other',
];

const formSchema = z.object({
  productUrl: z.string().url({ message: 'Please enter a valid URL.' }),
  name: z.string().min(3, { message: 'Product name must be at least 3 characters.' }),
  description: z.string().min(10, { message: 'Description must be at least 10 characters.' }),
  marketplace: z.enum(['Mercado Livre', 'Shopee', 'TikTok Shop', 'Temu', 'Other']),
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
        message: 'A description of at least 10 characters is needed to generate an image.',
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
        title: 'Image Generation Failed',
        description: result.error,
      });
    } else if (result.imageDataUri) {
      setGeneratedImage(result.imageDataUri);
      form.setValue('imageUrl', ''); // Clear manual image URL
      toast({
        title: 'Image Generated!',
        description: 'A new image has been created for your product.',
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
      title: 'Product Added!',
      description: `${values.name} has been added to your catalog.`,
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
          <DialogTitle>Add a New Product</DialogTitle>
          <DialogDescription>
            Enter the details of your product. You can link to an existing image or generate one with AI.
          </DialogDescription>
        </DialogHeader>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
            <FormField
              control={form.control}
              name="name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Product Name</FormLabel>
                  <FormControl>
                    <Input placeholder="e.g., Flexi-Rex" {...field} />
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
                  <FormLabel>Description</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="Describe your product. This will be used for AI image generation."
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
                      <FormLabel>Product URL</FormLabel>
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
                            <SelectValue placeholder="Select a marketplace" />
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
              <FormLabel>Product Image</FormLabel>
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
                    <p className="mt-2 text-sm text-muted-foreground">Generating image...</p>
                </div>
              )}
              <FormField
                control={form.control}
                name="imageUrl"
                render={({ field }) => (
                  <FormItem>
                    <FormControl>
                      <Input
                        placeholder="Paste image URL here"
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
                <span className="relative bg-background px-2">Or</span>
              </div>
              <Button
                type="button"
                variant="secondary"
                className="w-full"
                onClick={handleGenerate}
                disabled={isGenerating}
              >
                <Wand2 className="mr-2 h-4 w-4" />
                {isGenerating ? 'Generating...' : 'Generate with AI'}
              </Button>
            </div>

            <DialogFooter>
              <Button type="submit">Add Product</Button>
            </DialogFooter>
          </form>
        </Form>
      </DialogContent>
    </Dialog>
  );
}
