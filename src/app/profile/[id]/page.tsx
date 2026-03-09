import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Link as LinkIcon, MapPin, Star, UserPlus } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { creators, videos } from '@/lib/data';
import VideoCard from '@/components/video-card';

export default function ProfilePage({ params }: { params: { id: string } }) {
  const creator = creators.find((c) => c.id === params.id) || creators[0];

  return (
    <div className="container mx-auto max-w-6xl space-y-8">
      <Card className="overflow-hidden">
        <div className="relative h-48 w-full bg-muted">
          <Image
            src="https://picsum.photos/seed/profile-banner/1200/300"
            alt="Banner"
            fill
            className="object-cover"
            data-ai-hint="abstract background"
          />
        </div>
        <CardContent className="p-6">
          <div className="relative -mt-20 flex flex-col items-center gap-4 md:flex-row md:items-end md:gap-6">
            <Avatar className="h-32 w-32 border-4 border-background">
              <AvatarImage src={creator.avatar.imageUrl} alt={creator.name} />
              <AvatarFallback>{creator.name.slice(0, 2)}</AvatarFallback>
            </Avatar>
            <div className="mt-4 flex-1 text-center md:text-left">
              <h1 className="font-headline text-3xl font-bold">{creator.name}</h1>
              <p className="text-primary">{creator.talent}</p>
              <div className="mt-2 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-sm text-muted-foreground md:justify-start">
                <span className="flex items-center gap-1">
                  <MapPin className="h-4 w-4" /> San Francisco, CA
                </span>
                <span className="flex items-center gap-1">
                  <LinkIcon className="h-4 w-4" />{' '}
                  <a href="#" className="hover:underline">
                    website.com
                  </a>
                </span>
              </div>
            </div>
            <div className="flex w-full flex-col gap-2 sm:w-auto sm:flex-row md:mt-0">
              <Button size="lg" className="flex-1">
                <UserPlus className="mr-2 h-4 w-4" /> Follow
              </Button>
              <Button size="lg" variant="outline" className="flex-1">
                Hire Me
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <div>
        <Tabs defaultValue="videos" className="w-full">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="videos">Videos ({videos.length})</TabsTrigger>
            <TabsTrigger value="classes">Classes (0)</TabsTrigger>
            <TabsTrigger value="reviews">Reviews (1)</TabsTrigger>
          </TabsList>
          <TabsContent value="videos" className="mt-6">
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {videos.map((video) => (
                <VideoCard key={video.id} video={video} />
              ))}
            </div>
          </TabsContent>
          <TabsContent value="classes" className="mt-6 text-center">
            <p className="py-12 text-muted-foreground">No classes available yet.</p>
          </TabsContent>
          <TabsContent value="reviews" className="mt-6">
            <div className="space-y-6">
              <div className="flex gap-4">
                <Avatar>
                  <AvatarImage src="https://picsum.photos/seed/reviewer1/100/100" />
                  <AvatarFallback>AU</AvatarFallback>
                </Avatar>
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold">Alice Johnson</h4>
                    <div className="flex text-yellow-400">
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                      <Star className="h-4 w-4 fill-current" />
                    </div>
                  </div>
                  <p className="mt-1 text-sm text-muted-foreground">
                    Absolutely phenomenal dancer! Hired for our wedding and it was magical.
                  </p>
                </div>
              </div>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
