import type { Metadata } from 'next';
import '../styles/legal.css';
import LegalPage from '@/components/LegalPage';
import { legalViewport } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Terms & Conditions | JSW Motors',
  description: 'Terms and conditions for using the JSW Motors website operated by Gautam Modi Group.',
};
export const viewport = legalViewport;

export default function TermsPage() {
  return (
    <LegalPage title="Terms & Conditions" updated="24 December 2026">
        <p>These Terms &amp; Conditions apply to your use of this website, which is operated by Gautam Modi Group (“<strong>we</strong>”, “<strong>us</strong>”) to share information about JSW Motors and to let you register your interest, book a test drive or send an enquiry. By using this website you agree to these terms. If you do not agree, please do not use it.</p>

        <h2>1. About this website</h2>
        <p>This website gives general information about JSW Motors and its vehicles, including the JSW Combat. JSW Motors is a brand of the JSW Group. Gautam Modi Group is an automobile dealership group bringing JSW Motors closer to customers. Nothing on this website is an offer to sell, a booking or a reservation.</p>

        <h2>2. Registering your interest and test drives</h2>
        <ul>
          <li>Registering your interest means you would like to hear from us about JSW Motors and its vehicles. It does not create any obligation to buy, and it does not book or reserve a vehicle.</li>
          <li>A pre-reservation made on this website is a request for our team to contact you. No payment is taken here, and a vehicle is reserved only once our team confirms it with you.</li>
          <li>A test drive booked on this website is a request. Our team will contact you to confirm the date and time, depending on availability.</li>
          <li>You must give accurate details and your own mobile number.</li>
          <li>By ticking the consent box you agree that we may contact you by phone, SMS, WhatsApp or email about JSW Motors launches, reservations and offers, as explained in our <a className="l" href="/privacy-policy">Privacy Policy</a>. You can withdraw this consent at any time.</li>
        </ul>

        <h2>3. Product information</h2>
        <p>Vehicle specifications, features, colours and prices on this website are based on information published by JSW Motors and may change without notice. Prices shown are ex-showroom prices announced by JSW Motors; the on-road price includes registration, insurance and other charges and varies by variant and city. Some features are variant-specific or sold as accessories. Images are for illustration. Please confirm details with our showroom before you buy.</p>

        <h2>4. Intellectual property</h2>
        <p>The JSW Motors name and logo belong to JSW Motors and the JSW Group. The Gautam Modi Group name and logo belong to Gautam Modi Group. Website content, including text, images and video, is protected by intellectual property laws. You may not copy, reproduce, distribute or use it for commercial purposes without written permission.</p>

        <h2>5. Acceptable use</h2>
        <p>You agree not to misuse this website. This includes trying to gain unauthorised access, introducing harmful code, sending false or abusive submissions, or using the website in a way that breaks any law.</p>

        <h2>6. Accuracy and availability</h2>
        <p>We try to keep the information on this website accurate and the website available, but we do not promise that it will always be complete, current or free from interruption or error.</p>

        <h2>7. Limitation of liability</h2>
        <p>To the extent the law allows, we are not liable for any loss or damage arising from your use of, or inability to use, this website, or from relying on its content. Nothing in these terms limits any liability that cannot be limited by law.</p>

        <h2>8. Links to other sites</h2>
        <p>This website links to our social media pages. We do not control those sites and are not responsible for their content or practices.</p>

        <h2>9. Privacy</h2>
        <p>How we handle your personal information is explained in our <a className="l" href="/privacy-policy">Privacy Policy</a>.</p>

        <h2>10. Changes to these terms</h2>
        <p>We may update these terms from time to time. The date at the top shows when they were last changed. Continuing to use the website after a change means you accept the updated terms.</p>

        <h2>11. Governing law</h2>
        <p>These terms are governed by the laws of India. Courts in Thane, Maharashtra will have jurisdiction over any dispute, subject to applicable law.</p>

        <h2>12. Contact us</h2>
        <p>Gautam Modi Group<br />{' '}
        Phone: <a className="l" href="tel:+917567006665">+91 75670 06665</a></p>
    </LegalPage>
  );
}
