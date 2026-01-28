import { LoginForm } from "@/components/auth/login-form";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const bgImage = PlaceHolderImages.find(p => p.id === "login-background");

  return (
    <main className="relative min-h-screen w-full flex items-center justify-center p-4 overflow-hidden">
      {bgImage && (
        <Image
          src={bgImage.imageUrl}
          alt={bgImage.description}
          fill
          className="object-cover z-0 opacity-10"
          data-ai-hint={bgImage.imageHint}
          priority
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-br from-background via-background/80 to-background z-10" />
      <div className="z-20">
        <LoginForm />
      </div>
    </main>
  );
}
