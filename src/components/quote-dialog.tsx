'use client';

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Copy, Send } from 'lucide-react';

type QuoteDialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  product: { name: string; productUrl: string } | null;
};

export function QuoteDialog({ open, onOpenChange, product }: QuoteDialogProps) {
  const { toast } = useToast();
  const instagramUsername = "hashira3d";
  
  if (!product) return null;

  const message = `Olá! Gostaria de um orçamento para a peça "${product.name}".\nAqui está o link do modelo: ${product.productUrl}`;
  const instagramUrl = `https://www.instagram.com/${instagramUsername}/`;

  const handleCopy = () => {
    navigator.clipboard.writeText(message);
    toast({
      title: 'Mensagem Copiada!',
      description: 'Agora é só colar na conversa do Instagram.',
    });
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Pedir Orçamento</DialogTitle>
          <DialogDescription>
            Copie a mensagem abaixo e nos envie no Instagram para obter um orçamento para "{product.name}".
          </DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
            <Textarea
                value={message}
                readOnly
                rows={4}
                className="bg-muted"
            />
            <Button onClick={handleCopy} className="w-full" variant="outline">
                <Copy className="mr-2 h-4 w-4" />
                Copiar Mensagem
            </Button>
        </div>
        <DialogFooter>
          <Button asChild className="w-full">
            <a href={instagramUrl} target="_blank" rel="noopener noreferrer">
              <Send className="mr-2 h-4 w-4" />
              Contatar no Instagram
            </a>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
