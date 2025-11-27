import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { CheckCircle } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Products | PanPlus Heritage",
  description: "Explore our range of premium products, including Natraj Pan Masala, Pan Magic Mouth Freshener, Gulab Laccha, and Pan Magic Premium.",
};

const products = [
  {
    name: "Natraj Pan Masala",
    description: "The flagship blend that started it all. A perfect balance of richness, aroma, and signature Natraj taste.",
    image: getPlaceholderImage("natraj-pan-masala"),
    features: [
      "Classic flavour profile",
      "Premium ingredients",
      "Authentic aroma",
      "Trusted since 1979",
    ],
  },
  {
    name: "Pan Magic Mouth Freshener",
    description: "Refreshing. Light. Aromatic. A perfect everyday mouth freshener inspired by traditional Indian pan.",
    image: getPlaceholderImage("pan-magic-freshener"),
    features: [
      "Mild sweetness",
      "Digestive freshness",
      "Long-lasting aroma",
    ],
  },
  {
    name: "Gulab Laccha",
    description: "The flavour of celebration! Laccha infused with natural rose essence for a rich, floral taste.",
    image: getPlaceholderImage("gulab-laccha"),
    features: [
      "Genuine rose extract",
      "Crunchy texture",
      "Sweet, refreshing flavour",
    ],
  },
  {
    name: "Pan Magic Premium",
    description: "A stronger, more aromatic variant of Pan Magic for those who prefer bold freshness.",
    image: getPlaceholderImage("pan-magic-premium"),
    features: [
      "Premium aromatic blend",
      "Long-lasting freshness",
      "Enhanced flavor profile",
    ],
  },
];

export default function ProductsPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-headline text-primary">
          Our Products
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          A commitment to quality and tradition in every blend.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
        {products.map((product) => (
          <Card key={product.name} className="flex flex-col overflow-hidden transition-all duration-300 hover:shadow-2xl hover:border-accent">
            {product.image && (
              <div className="relative aspect-video">
                <Image
                  src={product.image.imageUrl}
                  alt={product.image.description}
                  fill
                  className="object-cover"
                  data-ai-hint={product.image.imageHint}
                />
              </div>
            )}
            <CardHeader>
              <CardTitle className="font-headline text-3xl">{product.name}</CardTitle>
              <CardDescription className="text-base">{product.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex-grow flex flex-col justify-end">
              <h4 className="font-semibold mb-3 text-foreground">Highlights:</h4>
              <ul className="space-y-2">
                {product.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-2 text-muted-foreground">
                    <CheckCircle className="h-4 w-4 text-accent" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}
