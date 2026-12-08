import type { Metadata } from 'next';
import Image from 'next/image';
import '../styles/contact.css';
import SiteHeader from '@/components/SiteHeader';
import CloseSection from '@/components/SiteFooter';
import LeadForm from '@/components/LeadForm';
import LocationCard from '@/components/LocationCard';
import PageMotion from '@/components/PageMotion';
import { ADDRESS, MAPS, PHONE } from '@/lib/locations';
import { d } from '@/lib/reveal';
import { mainViewport } from '@/lib/site';

export const metadata: Metadata = {
  title: 'Contact Us | JSW Motors × Gautam Modi Group',
  description: 'Contact JSW Motors Modi: call us, find our showrooms in Thane and Kalyan and our Thane workshop, or register your interest in the JSW Combat.',
};
export const viewport = mainViewport;

export default function ContactPage() {
  return (
    <>
      <SiteHeader page="contact" registerHref="#c-form" startsOnDark />

      <main>
        {/* 1 · HERO */}
        <section id="c-hero">
          <div className="c-photo" aria-hidden="true"><Image src="/assets/contact/road-end.webp" alt="" width={2560} height={1440} sizes="100vw" quality={85} preload /></div>
          <div className="in">
            <h1 className="wide">
              <span className="mask"><span style={d(150)}>Connect</span></span>{' '}
              <span className="mask"><span style={d(300)}>with us.</span></span>
            </h1>
            <p className="lead" data-r="" style={d(600)}>For enquiries about JSW Motors and the JSW Combat, connect with Gautam Modi Group.</p>
          </div>
          <a className="c-cue" href="#c-form" aria-label="Scroll to the next section"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7" /></svg></a>
        </section>

        {/* 2 · HELP + FORM */}
        <section id="c-form">
          <div className="in">
            <div className="c-help">
              <h2 className="wide" data-r="" style={d(100)}>We’re here to help you.</h2>
              <p className="lead" data-r="" style={d(240)}>Have a question about the JSW Combat, or need assistance? Leave your details and our team will get in touch.</p>
              <div className="phone" data-r="" style={d(320)}><small>Prefer to talk?</small><a href={PHONE.href}><svg viewBox="0 0 24 24"><path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1Z" /></svg>{PHONE.label}</a></div>
            </div>
            <div className="c-div" aria-hidden="true"></div>
            <LeadForm source="contact-us-page" submitLabel="Submit" boxDelay={200}
              success={{ title: 'Thank you.', text: 'We’ve received your details and our team will be in touch.' }}>
              <h3 className="t wide">Leave your details.</h3>
            </LeadForm>
          </div>
        </section>

        {/* 3 · LOCATIONS */}
        <section id="c-loc">
          <div className="in">
            <h2 className="wide" data-r="">Our locations</h2>
            <div className="locs">
              <LocationCard variant="loc" delay={150} tag="Showroom" name="JSW Motors Modi Thane" sub="Times Square" address={ADDRESS.thane} maps={MAPS.thane} />
              <LocationCard variant="loc" delay={260} tag="Showroom" name="JSW Motors Modi Kalyan" sub="Atlantic" address={ADDRESS.kalyan} maps={MAPS.kalyan} />
              <LocationCard variant="loc" delay={370} tag="Service workshop" name="JSW Motors Modi Thane" sub="Workshop" address={ADDRESS.workshop} maps={MAPS.workshop} />
            </div>
          </div>
        </section>

        <CloseSection>
          <h2 className="wide" data-r="">The next chapter starts here.</h2>
          <p data-r="" style={d(250)}>JSW Motors, brought closer to you by Gautam Modi Group.</p>
        </CloseSection>
      </main>

      <PageMotion page="contact" />
    </>
  );
}
