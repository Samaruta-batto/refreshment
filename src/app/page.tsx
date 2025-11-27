import Image from "next/image";
import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { getPlaceholderImage } from "@/lib/placeholder-images";
import { Award, ShieldCheck, Cog, Leaf, Users } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const products = [
  {
    name: "Natraj Pan Masala",
    description: "A timeless signature blend",
    image: getPlaceholderImage("natraj-pan-masala"),
  },
  {
    name: "Pan Magic Mouth Freshener",
    description: "Refreshment with a classic twist",
    image: getPlaceholderImage("pan-magic-freshener"),
  },
  {
    name: "Gulab Laccha",
    description: "Rich rose notes with the sweetness of tradition",
    image: getPlaceholderImage("gulab-laccha"),
  },
  {
    name: "Pan Magic Premium Freshener",
    description: "Stronger aroma, lasting freshness",
    image: getPlaceholderImage("pan-magic-premium"),
  },
];

const whyPanPlus = [
  {
    title: "Premium Ingredients",
    icon: <Leaf className="h-8 w-8 text-accent" />,
  },
  {
    title: "Legacy of 3 Generations",
    icon: <Users className="h-8 w-8 text-accent" />,
  },
  {
    title: "Modern Manufacturing",
    icon: <Cog className="h-8 w-8 text-accent" />,
  },
  {
    title: "Authentic Indian Flavours",
    icon: <Award className="h-8 w-8 text-accent" />,
  },
  {
    title: "Strict Quality Control",
    icon: <ShieldCheck className="h-8 w-8 text-accent" />,
  },
];

export default function Home() {
  const heroImage = getPlaceholderImage("hero-background");

  return (
    <div className="flex flex-col">
      {/* Hero Section */}
      <section className="relative h-[60vh] md:h-[80vh] flex items-center justify-center text-center text-white">
        {heroImage && (
          <Image
            src={heroImage.imageUrl}
            alt={heroImage.description}
            fill
            className="object-cover"
            priority
            data-ai-hint={heroImage.imageHint}
          />
        )}
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 p-4 max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-headline font-bold tracking-tight">
            PANPLUS – A Heritage of Taste, Aroma &amp; Trust Since 1979
          </h1>
          <p className="mt-4 text-lg md:text-xl max-w-2xl mx-auto text-white/90">
            Crafting India’s most cherished pan masala and mouth fresheners for
            over four decades.
          </p>
          <div className="mt-8 flex justify-center gap-4">
            <Button asChild size="lg" className="bg-primary hover:bg-primary/90 text-primary-foreground">
              <Link href="/products">Explore Our Products</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <Link href="/legacy">Know Our Legacy</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Our Legacy Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container max-w-7xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-headline text-primary">
            Our Legacy
          </h2>
          <div className="mt-6 max-w-3xl mx-auto text-lg text-muted-foreground">
            <p>
              A journey that began in 1979 with the vision of Shri Chhangamal
              Jain, today continues with passion, innovation and tradition
              under the leadership of the Jain family’s second and third
              generation.
            </p>
          </div>
          <div className="mt-10 inline-block">
            <Card className="shadow-lg">
              <CardContent className="p-6">
                <p className="text-2xl font-bold font-headline text-accent">
                  44+ Years of Excellence
                </p>
                <p className="mt-2 text-sm text-muted-foreground">
                  Family-Owned | Quality Driven | Tradition Powered
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-headline text-center text-primary">
            Featured Products
          </h2>
          <div className="mt-12">
            <Carousel opts={{ align: "start", loop: true }}>
              <CarouselContent>
                {products.map((product, index) => (
                  <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                    <div className="p-1">
                      <Card className="h-full flex flex-col overflow-hidden transition-all duration-300 hover:border-primary hover:shadow-2xl">
                        {product.image && (
                          <div className="aspect-video relative">
                            <Image
                              src={product.image.imageUrl}
                              alt={product.name}
                              fill
                              className="object-cover"
                              data-ai-hint={product.image.imageHint}
                            />
                          </div>
                        )}
                        <CardHeader>
                          <CardTitle className="font-headline">{product.name}</CardTitle>
                          <CardDescription>{product.description}</CardDescription>
                        </CardHeader>
                      </Card>
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious className="hidden sm:flex" />
              <CarouselNext className="hidden sm:flex" />
            </Carousel>
          </div>
          <div className="mt-12 text-center">
            <Button asChild variant="outline">
              <Link href="/products">View All Products</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Why PanPlus? Section */}
      <section className="py-16 md:py-24 bg-secondary">
        <div className="container max-w-7xl mx-auto px-4">
          <h2 className="text-3xl md:text-5xl font-headline text-center text-primary">
            Why PanPlus?
          </h2>
          <div className="mt-12 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {whyPanPlus.map((item) => (
              <div key={item.title} className="flex flex-col items-center text-center">
                <div className="flex items-center justify-center h-20 w-20 rounded-full bg-card shadow-md">
                  {item.icon}
                </div>
                <h3 className="mt-4 font-semibold font-headline">{item.title}</h3>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24">
        <div className="container max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl md:text-5xl font-headline text-accent">
            Become a Distributor
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-2xl mx-auto">
            Grow with one of North India’s trusted pan masala &amp; mouth
            freshener brands.
          </p>
          <div className="mt-8">
            <Button asChild size="lg">
              <Link href="/distribution">Enquire Now</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
