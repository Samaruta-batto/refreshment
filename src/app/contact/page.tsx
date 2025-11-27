import { ContactForm } from "@/components/contact-form";
import { Mail, MapPin, Phone } from "lucide-react";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact Us | PanPlus Heritage",
  description: "Get in touch with Ashok Brothers Pan Products Pvt. Ltd. for business inquiries or any questions.",
};

export default function ContactPage() {
  return (
    <div className="container max-w-7xl mx-auto px-4 py-16">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-6xl font-headline text-primary">
          Contact Us
        </h1>
        <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
          We'd love to hear from you. Reach out for business enquiries or any questions.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
        <div className="space-y-8">
            <div className="flex items-start gap-4">
                <MapPin className="h-8 w-8 text-accent mt-1 flex-shrink-0" />
                <div>
                    <h3 className="text-xl font-headline font-semibold">Address</h3>
                    <p className="text-muted-foreground">Ashok Brothers Pan Products Pvt. Ltd.</p>
                    <p className="text-muted-foreground">75/232, Halsey Road,</p>
                    <p className="text-muted-foreground">Kanpur, Uttar Pradesh, India</p>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <Mail className="h-8 w-8 text-accent mt-1 flex-shrink-0" />
                <div>
                    <h3 className="text-xl font-headline font-semibold">Email</h3>
                    <a href="mailto:info@panplus.co.in" className="text-muted-foreground hover:text-primary transition-colors">info@panplus.co.in</a><br />
                    <a href="mailto:contact@panplus.co.in" className="text-muted-foreground hover:text-primary transition-colors">contact@panplus.co.in</a>
                </div>
            </div>
            <div className="flex items-start gap-4">
                <Phone className="h-8 w-8 text-accent mt-1 flex-shrink-0" />
                <div>
                    <h3 className="text-xl font-headline font-semibold">Phone</h3>
                    <p className="text-muted-foreground">Contact us for phone details.</p>
                </div>
            </div>
        </div>
        <div className="bg-secondary p-8 rounded-lg shadow-lg">
          <h2 className="text-3xl font-headline text-center mb-6 text-accent">
            Business Enquiry
          </h2>
          <ContactForm />
        </div>
      </div>
    </div>
  );
}
