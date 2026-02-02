'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { GoogleAuthProvider, signInWithPopup, getAuth } from 'firebase/auth';
import { useAuth, useFirebaseApp } from '@/firebase';
import { Button } from '@/components/ui/button';
import { Box } from 'lucide-react';

export default function LoginPage() {
  const router = useRouter();
  const app = useFirebaseApp();
  const auth = useAuth();

  useEffect(() => {
    if (auth?.currentUser) {
      router.push('/products');
    }
  }, [auth, router]);

  const handleGoogleSignIn = async () => {
    if (!app) return;
    const auth = getAuth(app);
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
      router.push('/products');
    } catch (error) {
      console.error('Error signing in with Google', error);
    }
  };

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
      <div className="flex items-center gap-3 mb-8">
          <Box className="h-12 w-12 text-primary" />
          <h1 className="font-headline text-4xl font-bold text-white">
            Hashira3D
          </h1>
      </div>
      <div className="w-full max-w-sm text-center">
        <h2 className="text-2xl font-semibold mb-2">Login</h2>
        <p className="text-muted-foreground mb-6">Acesse para gerenciar seus produtos.</p>
        <Button onClick={handleGoogleSignIn} className="w-full" size="lg">
          Entrar com Google
        </Button>
      </div>
    </div>
  );
}
