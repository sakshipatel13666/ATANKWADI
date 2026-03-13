
import Image from 'next/image';
import Link from 'next/link';
import type { Video } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';

interface VideoCardProps {
  video: Video;
}

export default function VideoCard({ video }: VideoCardProps) {
  return (
    <div className="group">
      <Card className="overflow-hidden border-none bg-transparent shadow-none">
        <CardContent className="p-0">
          <Link href={`/video/${video.id}`}>
            <div className="relative aspect-video w-full overflow-hidden rounded-lg">
              <Image
                src={video.thumbnail.imageUrl}
                alt={video.title}
                fill
                className="object-cover transition-transform duration-300 group-hover:scale-105"
                data-ai-hint={video.thumbnail.imageHint}
              />
            </div>
          </Link>
          <div className="mt-4 flex items-start gap-4">
            <Link href={`/profile/${video.creator.id}`} className="flex-shrink-0">
              <Avatar className="h-10 w-10">
                <AvatarImage src={video.creator.avatar.imageUrl} alt={video.creator.name} />
                <AvatarFallback>{video.creator.name.charAt(0)}</AvatarFallback>
              </Avatar>
            </Link>
            <div>
              <Link href={`/video/${video.id}`}>
                <h3 className="font-semibold leading-tight line-clamp-2 group-hover:text-primary">
                  {video.title}
                </h3>
              </Link>
              <p className="mt-1 text-sm text-muted-foreground">{video.creator.name}</p>
              <p className="text-sm text-muted-foreground">
                {video.views} views &middot; {video.uploadedAt}
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
