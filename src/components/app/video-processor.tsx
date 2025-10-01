'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Copy, Link as LinkIcon } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Form, FormControl, FormField, FormItem, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { useToast } from '@/hooks/use-toast';

const FormSchema = z.object({
  videoUrl: z.string().url({ message: 'Please enter a valid video URL.' }),
});

type FormValues = z.infer<typeof FormSchema>;

export function VideoProcessor() {
  const { toast } = useToast();
  const [embedCode, setEmbedCode] = useState<string>('');
  
  const form = useForm<FormValues>({
    resolver: zodResolver(FormSchema),
    defaultValues: { videoUrl: '' },
  });

  const onSubmit = (data: FormValues) => {
    const proxiedUrl = `/api/proxy?url=${encodeURIComponent(data.videoUrl)}`;
    const generatedEmbedCode = `<iframe width="100%" height="100%" sandbox="allow-scripts allow-same-origin" allowfullscreen src="${proxiedUrl}"></iframe>`;
    setEmbedCode(generatedEmbedCode);
  };

  const handleCopy = () => {
    if (embedCode) {
      navigator.clipboard.writeText(embedCode);
      toast({
        title: 'Copied!',
        description: 'Embed code copied to clipboard.',
      });
    }
  };

  return (
    <div className="space-y-8">
      <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
        <CardHeader>
          <CardTitle>Enter Video URL</CardTitle>
          <CardDescription>
            Paste the URL of the video you want to embed.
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
                        <Input placeholder="https://example.com/video" className="pl-10" {...field} />
                      </FormControl>
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full sm:w-auto">
                Generate Embed Code
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {embedCode && (
        <div className="space-y-8 animate-in fade-in duration-500">
          <Card>
            <CardHeader>
              <CardTitle>Embedded Video</CardTitle>
              <CardDescription>Your video is now embedded and should bypass CORS issues.</CardDescription>
            </CardHeader>
            <CardContent>
              <div
                className="aspect-video w-full overflow-hidden rounded-lg bg-black"
                dangerouslySetInnerHTML={{ __html: embedCode }}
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
                  <code>{embedCode}</code>
                </pre>
              </div>
            </CardContent>
          </Card>
        </div>
      )}
    </div>
  );
}
