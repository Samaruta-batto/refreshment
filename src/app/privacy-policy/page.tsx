import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: "Privacy Policy | PanPlus Heritage",
  description: "Privacy Policy for PanPlus - Ashok Brothers Pan Products Pvt. Ltd.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className="container max-w-4xl mx-auto px-4 py-16">
      <div className="prose prose-invert prose-h1:font-headline prose-h1:text-primary prose-h1:text-4xl prose-h2:font-headline prose-h2:text-accent">
        <h1>Privacy Policy</h1>
        <p>
          <em>Last updated: {new Date().toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })}</em>
        </p>
        <p>
          Ashok Brothers Pan Products Pvt. Ltd. ("us", "we", or "our") operates
          the PanPlus website (the "Service"). This page informs you of our
          policies regarding the collection, use, and disclosure of personal
          data when you use our Service and the choices you have associated
          with that data.
        </p>

        <h2>1. Information Collection and Use</h2>
        <p>
          We collect several different types of information for various
          purposes to provide and improve our Service to you. This may include,
          but is not limited to, your name, email address, and phone number when
          you submit an inquiry form.
        </p>

        <h2>2. Use of Data</h2>
        <p>
          We use the collected data for various purposes:
        </p>
        <ul>
          <li>To provide and maintain our Service</li>
          <li>To notify you about changes to our Service</li>
          <li>To respond to your inquiries and provide customer support</li>
          <li>To gather analysis or valuable information so that we can improve our Service</li>
        </ul>
        
        <h2>3. Data Security</h2>
        <p>
            The security of your data is important to us, but remember that no method of transmission over the Internet, or method of electronic storage is 100% secure. While we strive to use commercially acceptable means to protect your Personal Data, we cannot guarantee its absolute security.
        </p>

        <h2>4. Changes to This Privacy Policy</h2>
        <p>
          We may update our Privacy Policy from time to time. We will notify
          you of any changes by posting the new Privacy Policy on this page.
          You are advised to review this Privacy Policy periodically for any
          changes.
        </p>

        <h2>5. Contact Us</h2>
        <p>
          If you have any questions about this Privacy Policy, please contact us
          via the details on our <a href="/contact">contact page</a>.
        </p>
      </div>
    </div>
  );
}
