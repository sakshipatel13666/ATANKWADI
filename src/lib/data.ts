import type { ImagePlaceholder } from './placeholder-images';
import { PlaceHolderImages } from './placeholder-images';

const findImage = (id: string): ImagePlaceholder => {
  const image = PlaceHolderImages.find((img) => img.id === id);
  if (!image) {
    console.warn(`Image with id "${id}" not found. Using default.`);
    return {
      id: 'default',
      description: 'Default placeholder',
      imageUrl: `https://picsum.photos/seed/${id}/640/360`,
      imageHint: 'placeholder',
    };
  }
  return image;
};

export interface Creator {
  id: string;
  name: string;
  talent: string;
  avatar: ImagePlaceholder;
  followers: number;
}

export interface Video {
  id: string;
  title: string;
  creator: Creator;
  thumbnail: ImagePlaceholder;
  views: string;
  uploadedAt: string;
}

export interface Category {
  id: string;
  name: string;
  image: ImagePlaceholder;
}

export const creators: Creator[] = [
  { id: '1', name: 'Alina Smith', talent: 'Dancer', avatar: findImage('creator-1'), followers: 125000 },
  { id: '2', name: 'Mark Johnson', talent: 'Musician', avatar: findImage('creator-2'), followers: 89000 },
  { id: '3', name: 'Clara Oswald', talent: 'Artist', avatar: findImage('creator-3'), followers: 230000 },
  { id: '4', name: 'James Corden', talent: 'Comedian', avatar: findImage('creator-4'), followers: 1200000 },
  { id: '5', name: 'Alex Fitness', talent: 'Fitness', avatar: findImage('creator-1'), followers: 450000 },
  { id: '6', name: 'Magic Mike', talent: 'Magician', avatar: findImage('creator-2'), followers: 600000 },
];

export const videos: Video[] = [
  { id: '1', title: 'Acoustic Cover of "Wonderwall"', creator: creators[1], thumbnail: findImage('video-1'), views: '1.2M', uploadedAt: '2 weeks ago' },
  { id: '2', title: 'My Latest Hip-Hop Choreography', creator: creators[0], thumbnail: findImage('video-2'), views: '3.5M', uploadedAt: '1 week ago' },
  { id: '3', title: 'Why Did the Chicken Cross the Road?', creator: creators[3], thumbnail: findImage('video-3'), views: '500K', uploadedAt: '3 days ago' },
  { id: '4', title: 'Making the Perfect Sourdough', creator: creators[2], thumbnail: findImage('video-4'), views: '890K', uploadedAt: '1 month ago' },
  { id: '5', title: 'Full Body HIIT Workout - No Equipment', creator: creators[4], thumbnail: findImage('video-5'), views: '2.1M', uploadedAt: '4 days ago' },
  { id: '6', title: 'The Ultimate Card Trick Revealed', creator: creators[5], thumbnail: findImage('video-6'), views: '4.2M', uploadedAt: '6 days ago' },
  { id: '1', title: 'Acoustic Cover of "Wonderwall"', creator: creators[1], thumbnail: findImage('video-1'), views: '1.2M', uploadedAt: '2 weeks ago' },
  { id: '2', title: 'My Latest Hip-Hop Choreography', creator: creators[0], thumbnail: findImage('video-2'), views: '3.5M', uploadedAt: '1 week ago' },

];

export const categories: Category[] = [
    { id: 'music', name: 'Music', image: findImage('category-music') },
    { id: 'dance', name: 'Dance', image: findImage('category-dance') },
    { id: 'art', name: 'Art', image: findImage('category-art') },
    { id: 'comedy', name: 'Comedy', image: findImage('category-comedy') },
]

export const user = {
  name: "John Doe",
  email: "john.doe@email.com",
  avatar: findImage('creator-1')
};
