import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { categories, creators, videos } from '@/lib/data';
import VideoCard from '@/components/video-card';
import CreatorCard from '@/components/creator-card';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function Home() {
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero-1');

  return (
    <div className="space-y-12">
      <section className="relative h-[400px] w-full overflow-hidden rounded-xl">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            data-ai-hint={heroImage.imageHint}
            priority
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent" />
        <div className="absolute bottom-0 left-0 p-8 text-white">
          <h1 className="font-headline text-4xl font-bold text-foreground md:text-5xl">
            Discover Your Next Favorite Talent
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            From singers to magicians, find incredible talents and classes from creators around the
            world.
          </p>
          <Button size="lg" className="mt-6">
            Explore Now <ArrowRight className="ml-2" />
          </Button>
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold tracking-tight">Trending Videos</h2>
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {videos.slice(0, 4).map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold tracking-tight">Featured Creators</h2>
        <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
          {creators.map((creator) => (
            <CreatorCard key={creator.id} creator={creator} />
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold tracking-tight">Popular Categories</h2>
        <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((category) => (
            <Link href={`/category/${category.id}`} key={category.id}>
              <Card className="group relative h-40 overflow-hidden">
                <Image
                  src={category.image.imageUrl}
                  alt={category.name}
                  fill
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={category.image.imageHint}
                />
                <div className="absolute inset-0 bg-black/50" />
                <CardContent className="absolute inset-0 flex items-center justify-center">
                  <h3 className="font-headline text-2xl font-bold text-white">{category.name}</h3>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </section>

      <section>
        <h2 className="font-headline text-3xl font-bold tracking-tight">New Uploads</h2>
        <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {videos.slice(4).map((video) => (
            <VideoCard key={video.id} video={video} />
          ))}
        </div>
      </section>
    </div>
  );
}
