import Image from 'next/image';
import { getPlaceholderImage } from '@/lib/placeholder-images';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Our Legacy | PanPlus Heritage",
  description: "A tradition passed through generations. Explore the journey of PanPlus from its founding in 1979 to the modern era.",
};

const timelineData = [
    {
        generation: 1,
        title: "The Founder",
        name: "Shri Chhangamal Jain",
        description: "The visionary who crafted Natraj Pan Masala and established a quality-first approach.",
        image: getPlaceholderImage('legacy-gen1'),
    },
    {
        generation: 2,
        title: "The Growth Leaders",
        name: "Shri Vinod Kumar Jain & Shri Ajay Kumar Jain",
        description: "They expanded the brand with innovation, distribution networks, and better manufacturing systems.",
        image: getPlaceholderImage('legacy-gen2'),
    },
    {
        generation: 3,
        title: "The Modern Era",
        name: "Shri Rohan Jain & Shri Prashu Jain",
        description: "The young leadership bringing updated packaging, modern marketing, and new-age expansion.",
        image: getPlaceholderImage('legacy-gen3'),
    },
];

export default function LegacyPage() {
    return (
        <div className="container max-w-7xl mx-auto px-4 py-16">
            <div className="text-center mb-16">
                <h1 className="text-4xl md:text-6xl font-headline text-primary">
                    A Tradition Passed Through Generations
                </h1>
                <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
                    What began as a small vision in 1979 has transformed into one of the region’s most respected pan masala and freshener brands.
                </p>
            </div>

            <div className="relative">
                {/* The vertical line */}
                <div className="absolute left-1/2 -translate-x-1/2 h-full w-0.5 bg-border hidden md:block" aria-hidden="true"></div>

                <div className="space-y-16">
                    {timelineData.map((item, index) => (
                        <div key={item.generation} className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative">
                            {/* Image */}
                            <div className={`flex justify-center ${index % 2 === 0 ? 'md:order-1' : 'md:order-2'}`}>
                                {item.image && (
                                    <Image
                                        src={item.image.imageUrl}
                                        alt={item.image.description}
                                        width={400}
                                        height={400}
                                        className="rounded-full aspect-square object-cover shadow-lg border-4 border-secondary"
                                        data-ai-hint={item.image.imageHint}
                                    />
                                )}
                            </div>

                            {/* Timeline point */}
                             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 h-6 w-6 rounded-full bg-secondary border-4 border-accent hidden md:block" aria-hidden="true"></div>
                            
                            {/* Content */}
                            <div className={`space-y-3 ${index % 2 === 0 ? 'md:order-2 md:text-left' : 'md:order-1 md:text-right'} text-center`}>
                                <p className="text-accent font-bold text-lg">Generation {item.generation}</p>
                                <h2 className="text-3xl font-headline text-primary">{item.title}</h2>
                                <h3 className="text-xl font-semibold text-foreground">{item.name}</h3>
                                <p className="text-muted-foreground">{item.description}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
