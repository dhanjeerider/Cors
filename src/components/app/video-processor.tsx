'use client';

import { useState, useTransition, useEffect, useMemo } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Copy, Link as LinkIcon, Loader2, Play, History, ExternalLink } from 'lucide-react';
import { processVideoUrl } from '@/app/actions';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';
import { useUser, useAuth, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { initiateAnonymousSignIn } from '@/firebase/non-blocking-login';
import { collection, query, orderBy } from 'firebase/firestore';
import { ScrollArea } from '@/components/ui/scroll-area';
import { formatDistanceToNow } from 'date-fns';

const FormSchema = z.object({
  videoUrl: z.string().url({ message: 'Please enter a valid video URL.' }),
});

type FormValues = z.infer<typeof FormSchema>;

type ServerState = {
  error: string;
  embedCode: string;
  videoUrl: string;
}

export function VideoProcessor() {
  const [isPending, startTransition] = useTransition();
  const { toast } = useToast();
  const [serverState, setServerState] = useState<ServerState>({ error: '', embedCode: '', videoUrl: '' });
  
  const auth = useAuth();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  useEffect(() => {
    if (!user && !isUserLoading) {
      initiateAnonymousSignIn(auth);
    }
  }, [user, isUserLoading, auth]);

  const proxiedVideosQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(collection(firestore, `users/${user.uid}/proxiedVideos`), orderBy('createdAt', 'desc'));
  }, [user, firestore]);

  const { data: history, isLoading: isHistoryLoading } = useCollection(proxiedVideosQuery);

  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: { videoUrl: '' },
  });

  const onSubmit = (data: FormValues) => {
    if (!user) {
      toast({
        variant: "destructive",
        title: "Error",
        description: "You must be signed in to process videos.",
      });
      return;
    }

    startTransition(async () => {
      const formData = new FormData();
      formData.append('videoUrl', data.videoUrl);
      formData.append('userId', user.uid);
      const result = await processVideoUrl(null, formData);
      setServerState(result);
      if (result.error) {
        toast({
          variant: "destructive",
          title: "Error",
          description: result.error,
        });
      } else {
        form.reset();
      }
    });
  };

  const handleCopy = () => {
    if (serverState.embedCode) {
      navigator.clipboard.writeText(serverState.embedCode);
      toast({
        title: 'Copied!',
        description: 'Embed code copied to clipboard.',
      });
    }
  };

  const handleHistoryItemClick = (embedCode: string, videoUrl: string) => {
    setServerState({ error: '', embedCode, videoUrl });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };


  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      <div className="md:col-span-2 space-y-8">
        <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
          <CardHeader>
            <CardTitle>Enter Video URL</CardTitle>
            <CardDescription>
              Paste the URL of the video you want to process.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
                <FormField
                  control={form.control}
                  name="videoUrl"
                  render={({ field }) => (
                    <FormItem>
                      <div className="relative">
                        <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                        <FormControl>
                          <Input placeholder="https://example.com/video.mp4" className="pl-10" {...field} />
                        </FormControl>
                      </div>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isPending || isUserLoading} className="w-full sm:w-auto">
                  {isPending ? (
                    <> <Loader2 className="mr-2 h-4 w-4 animate-spin" /> Processing... </>
                  ) : (
                    <> <Play className="mr-2 h-4 w-4" /> Process Video </>
                  )}
                </Button>
              </form>
            </Form>
          </CardContent>
        </Card>

        {serverState.embedCode && (
          <div className="space-y-8 animate-in fade-in duration-500">
            <Card>
              <CardHeader>
                <CardTitle>Video Player</CardTitle>
                <CardDescription>Your proxied video is ready to play.</CardDescription>
              </CardHeader>
              <CardContent>
                <div
                  className="aspect-video w-full overflow-hidden rounded-lg bg-black"
                  dangerouslySetInnerHTML={{ __html: serverState.embedCode.replace(/width="[^"]*"/, 'width="100%"').replace(/height="[^"]*"/, 'height="100%"') }}
                />
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div className="space-y-1.5">
                    <CardTitle>Embed Code</CardTitle>
                    <CardDescription>Copy this code to embed the video elsewhere.</CardDescription>
                  </div>
                  <Button variant="ghost" size="icon" onClick={handleCopy} aria-label="Copy embed code">
                    <Copy className="h-5 w-5 text-accent" />
                    <span className="sr-only">Copy code</span>
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="relative">
                  <pre className="w-full overflow-x-auto rounded-md bg-secondary p-4 font-mono text-sm text-secondary-foreground">
                    <code>{serverState.embedCode}</code>
                  </pre>
                </div>
              </CardContent>
            </Card>
          </div>
        )}
      </div>
      <div className="md:col-span-1">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <History className="h-5 w-5" />
              History
            </CardTitle>
            <CardDescription>Previously processed URLs.</CardDescription>
          </CardHeader>
          <CardContent>
            <ScrollArea className="h-96">
              {isHistoryLoading ? (
                <div className="space-y-2">
                  {[...Array(5)].map((_, i) => <Loader2 key={i} className="h-4 w-4 animate-spin" />)}
                </div>
              ) : history && history.length > 0 ? (
                <ul className="space-y-4">
                  {history.map(item => (
                    <li key={item.id} className="group flex items-center justify-between gap-2">
                      <button onClick={() => handleHistoryItemClick(item.embedCode, item.originalUrl)} className="text-left w-full">
                        <p className="text-sm font-medium truncate group-hover:text-primary transition-colors">{item.originalUrl}</p>
                        <p className="text-xs text-muted-foreground">
                          {item.createdAt ? formatDistanceToNow(item.createdAt.toDate(), { addSuffix: true }) : 'just now'}
                        </p>
                      </button>
                      <a href={item.originalUrl} target="_blank" rel="noopener noreferrer">
                         <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                      </a>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm text-muted-foreground">No history yet.</p>
              )}
            </ScrollArea>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
