export default function CategoryPage({ params }: { params: { id: string } }) {
  return (
    <div className="container mx-auto py-8">
      <h1 className="font-headline text-3xl font-bold capitalize">Category: {params.id}</h1>
      <p className="mt-2 text-muted-foreground">
        Browse all talents and videos in the {params.id} category.
      </p>
    </div>
  );
}
