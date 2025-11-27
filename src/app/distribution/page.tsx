import { ContactForm } from "@/components/contact-form";
import { BadgeCheck, Handshake, TrendingUp, Truck } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Distribution | PanPlus Heritage",
  description: "Partner with us. We invite distributors, wholesalers, and retailers to grow with our trusted brand.",
};

const benefits = [
    {
        icon: <TrendingUp className="h-8 w-8 text-primary"/>,
        title: "Fast-Moving Products",
        description: "Our products have high market demand and customer loyalty."
    },
    {
        icon: <BadgeCheck className="h-8 w-8 text-primary"/>,
        title: "Strong Brand Legacy",
        description: "Benefit from over 40 years of brand trust and recognition."
    },
    {
        icon: <Handshake className="h-8 w-8 text-primary"/>,
        title: "Attractive Margins",
        description: "We offer competitive pricing and margins to ensure your growth."
    },
    {
        icon: <Truck className="h-8 w-8 text-primary"/>,
        title: "Supportive Supply Chain",
        description: "Our efficient logistics ensure timely delivery and consistent supply."
    }
]

export default function DistributionPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 py-16">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="lg:order-2">
          <h1 className="text-4xl md:text-6xl font-headline text-primary">
            Partner With Us
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            We invite distributors, wholesalers, and retailers to grow with our
            trusted brand. Join a legacy of quality and become part of the
            PanPlus family.
          </p>
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {benefits.map(benefit => (
                <div key={benefit.title}>
                    {benefit.icon}
                    <h3 className="mt-3 text-xl font-headline font-semibold">{benefit.title}</h3>
                    <p className="mt-1 text-muted-foreground">{benefit.description}</p>
                </div>
            ))}
          </div>
        </div>

        <div className="lg:order-1 bg-secondary p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-headline text-center mb-6 text-accent">
            Become a Distributor
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
