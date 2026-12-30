import type { Metadata } from 'next';
import '../styles/legal.css';
import LegalPage from '@/components/LegalPage';
import { legalViewport } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Privacy Policy | JSW Motors',
  description: 'How Gautam Modi Group collects and uses your details when you register your interest, book a test drive or send an enquiry about JSW Motors.',
};
export const viewport = legalViewport;

export default function PrivacyPolicyPage() {
  return (
    <LegalPage title="Privacy Policy" updated="24 December 2026" footerLink={<a href="/terms-and-conditions" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>Terms &amp; Conditions</a>}>
        <p>This Privacy Policy explains how Gautam Modi Group (“<strong>we</strong>”, “<strong>us</strong>”) collects, uses and protects your personal information when you visit this website and book a test drive, ask to pre-reserve a vehicle or send us an enquiry about JSW Motors and the JSW Combat.</p>

        <h2>1. Information we collect</h2>
        <p>When you use our test drive, pre-reservation or contact form, we collect:</p>
        <ul>
          <li>Your full name</li>
          <li>Your mobile number</li>
          <li>The location and date you choose for a test drive</li>
          <li>Any message you write to us</li>
          <li>Your email address, if you choose to give it</li>
          <li>Your consent to be contacted</li>
        </ul>
        <p>We may also receive basic technical information, such as your browser type and pages visited, when you use the site. When you send a form, we also record the page you sent it from, the website that brought you here and any campaign tags in the link you followed.</p>

        <h2>2. How we use your information</h2>
        <ul>
          <li>To arrange your test drive or follow up on your pre-reservation request, if you make one.</li>
          <li>To keep you updated about the JSW Combat and other JSW Motors vehicles, including reservations, prices and deliveries, and to answer your enquiry.</li>
          <li>To contact you by phone, SMS, WhatsApp or email about JSW Motors launches, reservations, offers and events, where you have agreed to this.</li>
          <li>To understand interest by test drive location and improve our services.</li>
        </ul>
        <p>We process your information only with your consent, which you give by ticking the consent box on the form.</p>

        <h2>3. Sharing your information</h2>
        <p>We do not sell your personal information. We may share it with JSW Motors and with service providers who help us run this website and contact you, only as needed for the purposes above and under obligations to keep it confidential. We may also disclose information where the law requires it.</p>

        <h2>4. How long we keep it</h2>
        <p>We keep your information only for as long as needed to handle your enquiry, keep you informed and meet our legal obligations, after which we delete it or make it anonymous.</p>

        <h2>5. Security</h2>
        <p>We take reasonable technical and organisational steps to protect your information from unauthorised access, loss or misuse. No method of transmission over the internet is completely secure, so we cannot guarantee absolute security.</p>

        <h2>6. Your rights</h2>
        <p>Under applicable Indian law, including the Digital Personal Data Protection Act, 2023, you may:</p>
        <ul>
          <li>Ask to see the personal information we hold about you.</li>
          <li>Ask us to correct or update it.</li>
          <li>Withdraw your consent or ask us to delete your information at any time.</li>
          <li>Make a complaint about how we handle your information.</li>
        </ul>
        <p>To use any of these rights, or to stop receiving messages from us, contact us using the details below.</p>

        <h2 id="cookies">7. Cookies</h2>
        <p>This website uses Google Tag Manager to run Google Analytics and Google Ads. If you accept cookies, these services use cookies and similar technologies to:</p>
        <ul>
          <li>Understand how visitors find and use this website.</li>
          <li>Measure how well our advertising works, including whether a visit led to a form being sent.</li>
          <li>Show you advertising about JSW Motors that is more relevant to you.</li>
        </ul>
        <p>If you decline, or have not chosen yet, Google Analytics and Google Ads cookies stay off. Google’s tag still loads and may send Google limited signals, such as that a page was viewed, without using cookies. You can <a className="l" href="#cookies" data-cookie-settings="">change your cookie choice</a> at any time, here or from the link at the bottom of every page.</p>
        <p>Your light or dark mode choice is saved only in your browser, so the site looks the same on your next visit. How you reached the site (the referring website and any campaign tags) is also kept in your browser until you close the tab, and is sent to us only if you send a form.</p>
        <p>Google may receive information such as your IP address, device and browser type, and the pages you visit. We do not send the name, mobile number, email, showroom, date or message you enter in our forms to Google Analytics or Google Ads. You can block or delete cookies in your browser settings, and manage the ads you see in <a className="l" href="https://myadcenter.google.com/" target="_blank" rel="noopener noreferrer">Google’s My Ad Center</a>. To learn more, read <a className="l" href="https://policies.google.com/technologies/partner-sites" target="_blank" rel="noopener noreferrer">how Google uses information from sites that use its services</a>.</p>

        <h2>8. Links to other sites</h2>
        <p>This website links to our social media pages (Instagram, LinkedIn and Facebook) and to pages on jswmotors.com, such as the brochure and warranty terms. Those sites have their own privacy policies, and we are not responsible for how they handle your information.</p>

        <h2>9. Changes to this policy</h2>
        <p>We may update this policy from time to time. The date at the top shows when it was last changed.</p>

        <h2>10. Contact us</h2>
        <p>Gautam Modi Group<br />{' '}
        Phone: <a className="l" href="tel:+917567006665">+91 75670 06665</a></p>
    </LegalPage>
  );
}
