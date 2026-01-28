import Image from 'next/image';
import { LoginForm } from '@/components/auth/login-form';
import { Logo } from '@/components/logo';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function LoginPage() {
  const herImage = PlaceHolderImages.find(p => p.id === 'login-her');
  const himImage = PlaceHolderImages.find(p => p.id === 'login-him');

  return (
    <div className="relative h-screen w-screen overflow-hidden bg-background">
      <div className="hidden md:block absolute inset-0">
        <div 
          className="absolute inset-0 bg-her-primary-bg/50 transition-all" 
          style={{ clipPath: 'polygon(0 0, 55% 0, 45% 100%, 0 100%)' }}
        >
          {herImage && (
            <Image
              src={herImage.imageUrl}
              alt={herImage.description}
              fill
              className="object-cover opacity-20"
              data-ai-hint={herImage.imageHint}
              priority
            />
          )}
        </div>
        <div 
          className="absolute inset-0 bg-him-primary-bg/50 transition-all" 
          style={{ clipPath: 'polygon(55% 0, 100% 0, 100% 100%, 45% 100%)' }}
        >
          {himImage && (
             <Image
              src={himImage.imageUrl}
              alt={himImage.description}
              fill
              className="object-cover opacity-20"
              data-ai-hint={himImage.imageHint}
              priority
            />
          )}
        </div>
      </div>

      <div className="relative z-10 flex h-full flex-col items-center justify-center p-4 md:flex-row md:items-stretch md:justify-between md:p-0">
        <div className="absolute top-8 left-8">
          <Logo />
        </div>
        <div className="flex h-1/2 w-full flex-col items-center justify-center bg-her-primary-bg/80 backdrop-blur-sm rounded-lg md:h-full md:w-1/2 md:bg-transparent md:backdrop-blur-none">
          <div className="w-full max-w-sm">
            <LoginForm role="Her" />
          </div>
        </div>
        <div className="h-px w-full my-4 md:hidden bg-border"></div>
        <div className="flex h-1/2 w-full flex-col items-center justify-center bg-him-primary-bg/80 backdrop-blur-sm rounded-lg md:h-full md:w-1/2 md:bg-transparent md:backdrop-blur-none">
          <div className="w-full max-w-sm">
            <LoginForm role="Him" />
          </div>
        </div>
      </div>
    </div>
  );
}
