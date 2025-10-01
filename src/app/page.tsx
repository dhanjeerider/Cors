import { VideoProcessor } from "@/components/app/video-processor";
import { Zap } from 'lucide-react';

export default function Home() {
  return (
    <main className="flex min-h-screen w-full flex-col items-start justify-start bg-background p-4 sm:p-8">
      <div className="w-full max-w-7xl mx-auto space-y-8">
        <header className="text-center">
          <h1 className="flex items-center justify-center gap-3 text-4xl font-bold tracking-tight text-primary sm:text-5xl md:text-6xl">
            <Zap className="h-10 w-10" />
            BypassIt
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            Play videos without CORS issues. Paste a video URL, generate an embed code, and watch it directly.
          </p>
        </header>
        
        <VideoProcessor />

        <footer className="pt-8 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BypassIt. All Rights Reserved.</p>
        </footer>
      </div>
    </main>
  );
}
