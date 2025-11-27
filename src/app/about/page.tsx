import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Users, Goal, Eye } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us | PanPlus Heritage",
  description: "Discover the prestigious legacy of Ashok Brothers Pan Products Pvt. Ltd., a trusted name in India’s pan masala and mouth freshener industry since 1979.",
};


const family = [
  { name: "Shri Vinod Kumar Jain", role: "Growth Leader" },
  { name: "Shri Ajay Kumar Jain", role: "Growth Leader" },
  { name: "Shri Rohan Jain", role: "New-Age Visionary" },
  { name: "Shri Prashu Jain", role: "New-Age Visionary" },
];

export default function AboutPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-headline text-primary">
          Who We Are
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          PanPlus represents the prestigious legacy of Ashok Brothers Pan
          Products Pvt. Ltd., a trusted name in India’s pan masala and mouth
          freshener industry since 1979.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-muted-foreground text-lg">
          <p>
            Founded by the visionary Shri Chhangamal Jain, our journey began
            with the iconic Natraj Pan Masala, a blend that quickly became
            synonymous with premium flavour and unwavering trust.
          </p>
          <p>
            Today, this legacy of excellence is not just preserved but is
            actively nurtured and carried forward by the second and third
            generations of the Jain family.
          </p>
        </div>
        <div className="bg-secondary p-8 rounded-lg">
          <h3 className="font-headline text-2xl mb-4 flex items-center gap-3">
            <Users className="text-accent h-7 w-7" />
            Nurtured by Family
          </h3>
          <ul className="space-y-3">
            {family.map((member) => (
              <li key={member.name} className="flex flex-col">
                <span className="font-semibold text-foreground">{member.name}</span>
                <span className="text-sm text-accent">{member.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card className="hover:border-primary transition-colors">
          <CardHeader className="flex flex-row items-center gap-4">
            <Eye className="h-10 w-10 text-accent" />
            <CardTitle className="font-headline text-3xl">Our Vision</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-lg">
              To be India’s most loved and respected pan products brand,
              trusted for purity, taste, and heritage.
            </p>
          </CardContent>
        </Card>
        <Card className="hover:border-primary transition-colors">
          <CardHeader className="flex flex-row items-center gap-4">
            <Goal className="h-10 w-10 text-accent" />
            <CardTitle className="font-headline text-3xl">Our Mission</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-muted-foreground text-lg">
              To deliver the finest pan masala and mouth fresheners, blending
              authentic Indian flavors with modern production standards.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
