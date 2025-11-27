import Image from "next/image";
import { getPlaceholderImage, placeholderImages } from "@/lib/placeholder-images";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Gallery | PanPlus Heritage",
  description: "A visual journey through our world. Explore images of our manufacturing plant, high-resolution product shots, legacy moments, and more.",
};

export default function GalleryPage() {
    const galleryImages = placeholderImages.filter(img => img.id.startsWith('gallery-'));

  return (
    <div className="container max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-headline text-primary">
          Gallery
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          A visual journey through our manufacturing, products, and heritage.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {galleryImages.map((image) => (
          <div key={image.id} className="group relative aspect-w-4 aspect-h-3 overflow-hidden rounded-lg shadow-lg">
            <Image
              src={image.imageUrl}
              alt={image.description}
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              data-ai-hint={image.imageHint}
            />
            <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                <p className="text-white text-sm">{image.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
