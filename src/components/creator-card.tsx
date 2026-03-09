import Link from 'next/link';
import type { Creator } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from './ui/button';

interface CreatorCardProps {
  creator: Creator;
}

export default function CreatorCard({ creator }: CreatorCardProps) {
  return (
    <Link href={`/profile/${creator.id}`} className="block">
      <Card className="h-full overflow-hidden text-center transition-all hover:bg-muted hover:shadow-lg">
        <CardContent className="flex h-full flex-col justify-center p-4">
          <Avatar className="mx-auto h-20 w-20">
            <AvatarImage src={creator.avatar.imageUrl} alt={creator.name} />
            <AvatarFallback>{creator.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <h3 className="mt-4 font-semibold line-clamp-1">{creator.name}</h3>
          <p className="text-sm text-muted-foreground">{creator.talent}</p>
          <Button variant="outline" size="sm" className="mt-4 w-full">
            Follow
          </Button>
        </CardContent>
      </Card>
    </Link>
  );
}
