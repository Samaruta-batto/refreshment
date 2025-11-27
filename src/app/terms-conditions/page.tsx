import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Terms & Conditions | PanPlus Heritage",
  description: "Terms and Conditions for using the PanPlus website.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-16">
      <div className="prose prose-invert prose-h1:font-headline prose-h1:text-primary prose-h1:text-4xl prose-h2:font-headline prose-h2:text-accent">
        <h1>Terms and Conditions</h1>
        <p>
          <em>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</em>
        </p>
        <p>
          Please read these terms and conditions carefully before using Our
          Service.
        </p>

        <h2>1. Acknowledgment</h2>
        <p>
          These are the Terms and Conditions governing the use of this Service
          and the agreement that operates between You and the Company. These
          Terms and Conditions set out the rights and obligations of all users
          regarding the use of the Service.
        </p>

        <h2>2. Intellectual Property</h2>
        <p>
          The Service and its original content, features and functionality are
          and will remain the exclusive property of Ashok Brothers Pan Products
          Pvt. Ltd. and its licensors. The Service is protected by copyright,
          trademark, and other laws of both India and foreign countries.
        </p>

        <h2>3. Links to Other Websites</h2>
        <p>
          Our Service may contain links to third-party web sites or services
          that are not owned or controlled by the Company. The Company has no
          control over, and assumes no responsibility for, the content, privacy
          policies, or practices of any third-party web sites or services.
        </p>

        <h2>4. Limitation of Liability</h2>
        <p>
          Notwithstanding any damages that You might incur, the entire
          liability of the Company and any of its suppliers under any provision
          of this Terms and your exclusive remedy for all of the foregoing
          shall be limited to the amount actually paid by You through the
          Service or 100 USD if You haven't purchased anything through the
          Service.
        </p>

        <h2>5. Changes to These Terms and Conditions</h2>
        <p>
          We reserve the right, at Our sole discretion, to modify or replace
          these Terms at any time. If a revision is material We will make
          reasonable efforts to provide at least 30 days' notice prior to any
          new terms taking effect.
        </p>

        <h2>6. Contact Us</h2>
        <p>
          If you have any questions about these Terms and Conditions, You can
          contact us via the details on our <a href="/contact">contact page</a>.
        </p>
      </div>
    </div>
  );
}
