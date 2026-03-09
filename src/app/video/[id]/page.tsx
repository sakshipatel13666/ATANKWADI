export default function VideoPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto py-8">
      <h1 className="font-headline text-3xl font-bold">Video: {params.id}</h1>
      <p className="mt-2 text-muted-foreground">This is where the video player and details will go.</p>
    </div>
  );
}
