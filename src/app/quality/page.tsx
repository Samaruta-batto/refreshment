import Image from 'next/image';
import { ShieldCheck } from "lucide-react";
import type { Metadata } from 'next';
import { getPlaceholderImage } from '@/lib/placeholder-images';

export const metadata: Metadata = {
  title: "Quality & Manufacturing | PanPlus Heritage",
  description: "Learn about our state-of-the-art production, high-grade ingredients, and rigorous quality control that define every PanPlus product.",
};

const qualityPoints = [
  "State-of-the-art production facility",
  "High-grade supari & natural flavours",
  "Automated processing & packaging",
  "Rigorous hygiene standards",
  "Batch-wise quality testing",
];

export default function QualityPage() {
  const qualityImage = getPlaceholderImage("gallery-plant-2");

  return (
    <div className="bg-secondary">
      <div className="container max-w-7xl mx-auto px-4 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <h1 className="text-4xl md:text-6xl font-headline text-primary">
              Uncompromising Quality
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Our commitment to excellence is infused into every step of our
              manufacturing process. From sourcing the finest raw materials to
              state-of-the-art packaging, we ensure that every product meets the
              highest standards of purity and taste.
            </p>
            <ul className="mt-8 space-y-4">
              {qualityPoints.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <ShieldCheck className="h-6 w-6 text-accent flex-shrink-0 mt-1" />
                  <span className="text-lg text-foreground">{point}</span>
                </li>
              ))}
            </ul>
            <p className="mt-10 text-2xl font-headline text-accent italic">
              "Quality is not a promise — it is our tradition."
            </p>
          </div>
          <div>
            {qualityImage && (
                <div className="aspect-square relative rounded-lg overflow-hidden shadow-2xl">
                    <Image
                    src={qualityImage.imageUrl}
                    alt={qualityImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={qualityImage.imageHint}
                    />
                </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
