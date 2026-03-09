'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { generateVideoDescriptionAndTags } from '@/ai/flows/generate-video-description-and-tags';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, UploadCloud, Loader2 } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const uploadSchema = z.object({
  videoFile: z
    .any()
    .refine((files) => files?.length > 0, 'Video file is required.'),
  briefSummary: z.string().min(10, 'Summary must be at least 10 characters.'),
  keywords: z.string().optional(),
  title: z.string().min(5, 'Title is required.'),
  description: z.string().min(20, 'Description is required.'),
  tags: z.string().min(1, 'At least one tag is required.'),
  category: z.string({ required_error: 'Category is required.' }),
});

type UploadFormValues = z.infer<typeof uploadSchema>;

export default function UploadPage() {
  const { toast } = useToast();
  const [isGenerating, setIsGenerating] = useState(false);
  const [fileName, setFileName] = useState('');


  const form = useForm<UploadFormValues>({
    resolver: zodResolver(uploadSchema),
    defaultValues: {
      briefSummary: '',
      keywords: '',
      title: '',
      description: '',
      tags: '',
    },
  });

  const handleGenerate = async () => {
    const briefSummary = form.getValues('briefSummary');
    const keywords = form.getValues('keywords');

    if (!briefSummary) {
      form.setError('briefSummary', { message: 'Please provide a brief summary to generate content.' });
      return;
    }

    setIsGenerating(true);
    try {
      const result = await generateVideoDescriptionAndTags({
        briefSummary,
        keywords: keywords ? keywords.split(',').map((k) => k.trim()) : [],
      });

      if (result) {
        form.setValue('title', result.title, { shouldValidate: true });
        form.setValue('description', result.description, { shouldValidate: true });
        form.setValue('tags', result.tags.join(', '), { shouldValidate: true });
        toast({
          title: 'AI Generation Successful',
          description: 'Title, description, and tags have been generated.',
        });
      }
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'AI Generation Failed',
        description: 'Something went wrong. Please try again.',
      });
    } finally {
      setIsGenerating(false);
    }
  };
  
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      form.setValue('videoFile', files);
      setFileName(files[0].name);
    }
  }

  const onSubmit = (data: UploadFormValues) => {
    console.log(data);
    toast({
      title: 'Upload Submitted!',
      description: 'Your video is being processed.',
    });
  };

  return (
    <div className="container mx-auto max-w-4xl py-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Upload Your Talent</CardTitle>
          <CardDescription>
            Fill in the details below to showcase your video to the world.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
              <FormField
                control={form.control}
                name="videoFile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Video File</FormLabel>
                    <FormControl>
                      <div className="flex w-full items-center justify-center">
                        <label
                          htmlFor="dropzone-file"
                          className="flex h-64 w-full cursor-pointer flex-col items-center justify-center rounded-lg border-2 border-dashed bg-card hover:bg-muted"
                        >
                          <div className="flex flex-col items-center justify-center pt-5 pb-6">
                            <UploadCloud className="mb-3 h-10 w-10 text-muted-foreground" />
                            {fileName ? (
                               <p className="font-semibold text-foreground">{fileName}</p>
                            ) : (
                                <>
                                <p className="mb-2 text-sm text-muted-foreground">
                                    <span className="font-semibold">Click to upload</span> or drag and drop
                                </p>
                                <p className="text-xs text-muted-foreground">
                                    MP4, MOV, AVI, etc. (MAX. 500MB)
                                </p>
                                </>
                            )}
                          </div>
                          <Input
                            id="dropzone-file"
                            type="file"
                            className="hidden"
                            onChange={handleFileChange}
                          />
                        </label>
                      </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="space-y-2 rounded-lg border bg-muted/20 p-4">
                <div className='flex items-center gap-2'>
                  <Sparkles className="h-5 w-5 text-primary" />
                  <h3 className="text-lg font-semibold">AI Content Assistant</h3>
                </div>
                <p className="text-sm text-muted-foreground">
                  Provide a summary and keywords, and let our AI help you craft the perfect title,
                  description, and tags.
                </p>
              </div>

              <FormField
                control={form.control}
                name="briefSummary"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Brief Summary of Video</FormLabel>
                    <FormControl>
                      <Textarea
                        placeholder="e.g., A tutorial on how to play 'Stairway to Heaven' on an acoustic guitar, including chord breakdowns."
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="keywords"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Keywords (comma-separated)</FormLabel>
                    <FormControl>
                      <Input
                        placeholder="e.g., guitar lesson, acoustic, classic rock, tutorial"
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <Button type="button" onClick={handleGenerate} disabled={isGenerating}>
                {isGenerating ? (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                ) : (
                  <Sparkles className="mr-2 h-4 w-4" />
                )}
                Generate with AI
              </Button>

              <hr className="border-border" />

              <FormField
                control={form.control}
                name="title"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Video Title</FormLabel>
                    <FormControl>
                      <Input placeholder="Your video's title" {...field} />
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
                        placeholder="Tell viewers more about your video"
                        rows={5}
                        {...field}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              
              <div className='grid grid-cols-1 md:grid-cols-2 gap-8'>
                 <FormField
                    control={form.control}
                    name="tags"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Tags (comma-separated)</FormLabel>
                        <FormControl>
                        <Input placeholder="e.g., singer, pop, cover" {...field} />
                        </FormControl>
                        <FormMessage />
                    </FormItem>
                    )}
                />

                <FormField
                    control={form.control}
                    name="category"
                    render={({ field }) => (
                    <FormItem>
                        <FormLabel>Category</FormLabel>
                        <Select onValueChange={field.onChange} defaultValue={field.value}>
                        <FormControl>
                            <SelectTrigger>
                            <SelectValue placeholder="Select a category" />
                            </SelectTrigger>
                        </FormControl>
                        <SelectContent>
                            <SelectItem value="music">Music</SelectItem>
                            <SelectItem value="dance">Dance</SelectItem>
                            <SelectItem value="art">Art</SelectItem>
                            <SelectItem value="comedy">Comedy</SelectItem>
                             <SelectItem value="teaching">Teaching</SelectItem>
                            <SelectItem value="fitness">Fitness</SelectItem>
                        </SelectContent>
                        </Select>
                        <FormMessage />
                    </FormItem>
                    )}
                />
              </div>

              <Button type="submit" size="lg" className="w-full">
                Upload Video
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
