import type { Metadata } from 'next';
import Image from 'next/image';
import '../styles/home.css';
import SiteHeader from '@/components/SiteHeader';
import CloseSection from '@/components/SiteFooter';
import HeroFilm from '@/components/HeroFilm';
import LeadForm from '@/components/LeadForm';
import Faq, { type FaqItem } from '@/components/Faq';
import LocationCard from '@/components/LocationCard';
import PageMotion from '@/components/PageMotion';
import { ArrowCta, ArrowLong } from '@/components/icons';
import { ADDRESS, MAPS, PHONE } from '@/lib/locations';
import { d } from '@/lib/reveal';
import { mainViewport } from '@/lib/site';

export const metadata: Metadata = {
  title: 'The Vision | JSW Motors Thane & Kalyan',
  description: "JSW Motors, the JSW Group's entry into next-generation passenger mobility, brought closer to you by Gautam Modi Group in Thane and Kalyan. See the new JSW Combat plug-in hybrid SUV and book a test drive.",
};
export const viewport = mainViewport;

const FAQ: FaqItem[] = [
  { q: 'What is JSW Motors?', a: <>JSW Motors is the JSW Group’s passenger vehicle company, established in 2024 to build next-generation, sustainable vehicles for India. Its greenfield manufacturing facility is in Chhatrapati Sambhaji Nagar, Maharashtra.</> },
  { q: 'Who is Gautam Modi Group?', a: <>Gautam Modi Group is an automotive group whose family roots in the business go back to 1932. It represents brands including Hyundai, Mahindra, Audi, Kia and MG, and now brings JSW Motors to Thane and Kalyan. <a href="/about-us">Read our story</a>.</> },
  { q: 'Is the JSW Combat available now?', a: <>Yes. The JSW Combat launched on 3 December 2026 and you can see it at our Thane and Kalyan showrooms. JSW Motors expects deliveries to begin in mid-January 2027. <a href="/">Explore the Combat</a>.</> },
  { q: 'How much does the JSW Combat cost?', a: <>JSW Motors has announced an ex-showroom price from ₹40,99,000. The on-road price depends on the variant, registration and insurance, so <a href="/contact-us">contact us</a> for an exact quote in Thane or Kalyan.</> },
  { q: 'What is a plug-in hybrid?', a: <>A plug-in hybrid (PHEV) has a battery you can charge at home and a petrol engine. The Combat drives up to 89 km on electricity alone, enough for most daily commutes, and switches to hybrid mode for longer trips, with a combined range of over 1,100 km.</> },
  { q: 'How do I get in touch?', a: <><a href="#register">Book a test drive</a>, call us on <a href={PHONE.href}>{PHONE.label}</a>, or visit our showrooms in Thane and Kalyan.</> },
  { q: 'Where will my JSW Motors car be serviced?', a: <>At our JSW Motors Modi Thane workshop in Kothari Compound, Manpada, Thane West. Every Combat also gets 5 years of free 24×7 roadside assistance on 1800-234-1033.</> },
  { q: 'What warranty comes with the Combat?', a: <>JSW Motors covers the car for 5 years or 1,50,000 km, and the high-voltage battery and drive motor for 8 years or 1,50,000 km, whichever comes first. <a href="https://www.jswmotors.com/jsw-motors-limited-new-vehicle-warranty" target="_blank" rel="noopener">Read the warranty terms</a>.</> },
  { q: 'What happens after I book a test drive?', a: <>Our team will call you to arrange a date and time at the showroom you chose. We may also contact you about JSW Motors launches, reservations and offers. You can withdraw your consent at any time. See our <a href="/privacy-policy">Privacy Policy</a>.</> },
];

export default function HomePage() {
  return (
    <>
      <SiteHeader page="home" registerHref="#register" startsOnDark />

      <main>
        {/* 1 · HERO */}
        <section id="hero">
          <HeroFilm />
          <div className="in">
            <h1 className="wide">
              <span className="mask"><span style={d(200)}>Mobility,</span></span>{' '}
              <em className="mask"><span style={d(380)}>Reimagined.</span></em>
            </h1>
            <p className="sub" data-r="" style={d(900)}>The JSW Combat has arrived. Come and meet it in Thane and Kalyan.</p>
            <a className="cta" href="#combat" data-r="" style={d(1100)}><span className="u">Meet the Combat</span><ArrowCta /></a>
            <div className="byline" data-r="" style={d(1300)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/gmg-logo.png" alt="Gautam Modi Group" width="374" height="337" /><i></i>
              <span>Brought to you by<b>Gautam Modi Group</b></span>
            </div>
          </div>
        </section>

        {/* 2 · JSW COMBAT (the first JSW Motors car; full details on /combat) */}
        <section id="combat">
          <div className="in">
            <h2 className="wide" data-r="" style={d(100)}>Meet the JSW Combat.</h2>
            <div className="cb-grid">
              <a className="cb-shot" href="/" data-r="" style={d(200)} aria-label="Explore the JSW Combat">
                <Image src="/assets/combat/ext-nilgiri-green.webp" alt="JSW Combat in Nilgiri Green parked on a hilltop" width={2000} height={1126} sizes="(max-width: 900px) 100vw, 60vw" quality={85} />
              </a>
              <div>
                <p className="lead" data-r="" style={d(250)}>A plug-in hybrid SUV that runs on electricity for the daily commute and switches to its turbo petrol engine for the long drive. No range worries, no charging anxiety.</p>
                <div className="cb-nums" data-r="" style={d(320)}>
                  <div><b>89 km</b><span>Pure electric range</span></div>
                  <div><b>1,100+ km</b><span>Combined range</span></div>
                  <div><b>359 PS</b><span>Combined power</span></div>
                  <div><b>L2+</b><span>ADAS with 24 functions</span></div>
                </div>
                <p className="cb-price" data-r="" style={d(380)}>Ex-showroom from <b>₹40,99,000*</b></p>
                <div className="btns" data-r="" style={d(440)}>
                  <a className="btn solid" href="/">Explore the Combat <ArrowLong /></a>
                  <a className="btn ghost" href="#register">Book a test drive</a>
                </div>
                <p className="cb-note" data-r="" style={d(480)}>*Ex-showroom price announced by JSW Motors. Ask us for the on-road price in Thane and Kalyan.</p>
              </div>
            </div>
          </div>
        </section>

        {/* 3 · JSW MOTORS (a new name, built on something bigger) */}
        <section id="jsw">
          <div className="in">
            <div>
              <h2 className="wide" data-r="" style={d(100)}>A new name. Built on something bigger.</h2>
              <p className="lead" data-r="" style={d(300)}>Introducing JSW Motors, the JSW Group’s entry into next-generation passenger mobility, designed for the way India moves next.</p>
            </div>
            <div>
              <ul className="pillars" data-r="" style={d(200)}><li>Engineering</li><li>Innovation</li><li>Progress</li><li>Sustainability</li></ul>
              <div className="facts">
                <div data-r="" style={d(300)}><b>2024</b><span>JSW Motors established</span></div>
                <div data-r="" style={d(420)}><b>$25 billion</b><span>JSW Group, one of India’s fastest-growing conglomerates</span></div>
                <div data-r="" style={d(540)}><b>5 lakhs</b><span>Cars a year from its 546-acre plant in Chhatrapati Sambhajinagar, Maharashtra</span></div>
              </div>
            </div>
          </div>
        </section>

        {/* 4 · GAUTAM MODI GROUP (teaser for About Us) */}
        <section id="gmg">
          <div className="in">
            <div className="gmg-head">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/gmg-logo.png" alt="Gautam Modi Group" width="374" height="337" data-r="" />
              <h2 className="wide" data-r="" style={d(150)}>A new journey. A trusted partner.</h2>
              <p className="lead" data-r="" style={d(250)}>JSW Motors comes to Thane and Kalyan through Gautam Modi Group, one of the region’s most experienced automotive families.</p>
              <a className="cta" href="/about-us" data-r="" style={d(350)}><span className="u">Read our story</span><ArrowCta /></a>
            </div>
          </div>
        </section>

        {/* 5 · BOOK A TEST DRIVE (keeps the id "register" so existing links still work) */}
        <section id="register">
          <div className="in">
            <LeadForm source="home-page" ask="showroom" submitLabel="Book a Test Drive" formDelay={300}
              success={{ title: 'Thank you.', text: 'We’ve received your request. Our team will call you to arrange your test drive.' }}>
              <h2 className="wide" data-r="" style={d(100)}>Book a Test Drive.</h2>
              <p className="lead" data-r="" style={d(150)}>Leave your details, choose your showroom and our team will call you to arrange your drive in the JSW Combat.</p>
            </LeadForm>
          </div>
        </section>

        {/* 6 · VISIT US */}
        <section id="visit">
          <div className="in">
            <div className="visit-head">
              <div>
                <h2 className="wide" data-r="" style={d(100)}>Find JSW Motors near you.</h2>
              </div>
            </div>
            <div className="places">
              <LocationCard variant="place" delay={200} tag="Showroom" name="JSW Motors Modi Thane" sub="Times Square Showroom" address={ADDRESS.thane} maps={MAPS.thane} />
              <LocationCard variant="place" delay={320} tag="Showroom" name="JSW Motors Modi Kalyan" sub="Atlantic" address={ADDRESS.kalyan} maps={MAPS.kalyan} />
              <LocationCard variant="place" delay={440} tag="Workshop" name="JSW Motors Modi Thane" sub="Service workshop" address={ADDRESS.workshop} maps={MAPS.workshop} />
            </div>
          </div>
        </section>

        {/* 7 · FAQ */}
        <section id="faq">
          <div className="in">
            <div className="side">
              <h2 className="wide" data-r="" style={d(100)}>Questions, answered.</h2>
              <p className="lead" data-r="" style={d(200)}>Can’t find what you’re looking for? <a href="/contact-us" style={{ textDecoration: 'underline', textUnderlineOffset: '3px' }}>Get in touch</a>.</p>
            </div>
            <Faq items={FAQ} />
          </div>
        </section>

        {/* 8 · CLOSING + FOOTER */}
        <CloseSection>
          <h2 className="wide" data-r="">The Combat is here.</h2>
          <p data-r="" style={d(250)}>JSW Motors, brought closer to you by Gautam Modi Group.</p>
        </CloseSection>
      </main>

      <PageMotion page="home" />
    </>
  );
}
