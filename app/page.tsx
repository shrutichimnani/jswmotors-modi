import type { Metadata } from 'next';
import Image from 'next/image';
import './styles/combat.css';
import SiteHeader from '@/components/SiteHeader';
import CloseSection from '@/components/SiteFooter';
import LeadForm from '@/components/LeadForm';
import Faq, { type FaqItem } from '@/components/Faq';
import SectionNav, { type NavSection } from '@/components/SectionNav';
import PageMotion from '@/components/PageMotion';
import { ColourPicker, TrimPicker } from '@/components/CombatPickers';
import { ArrowLong, ArrowOut } from '@/components/icons';
import { MAPS, PHONE } from '@/lib/locations';
import { d } from '@/lib/reveal';
import { mainViewport } from '@/lib/site';

export const metadata: Metadata = {
  title: 'JSW Combat Plug-in Hybrid SUV | JSW Motors Modi, Thane & Kalyan',
  description: 'The JSW Combat plug-in hybrid SUV: 359 PS, 89 km electric range, 1,100+ km combined range, from ₹40,99,000 ex-showroom. See it at JSW Motors Modi in Thane and Kalyan and book a test drive.',
};
export const viewport = mainViewport;

const BROCHURE = 'https://www.jswmotors.com/assets/pdf/combat-brochure.pdf';
const HALF = '(max-width: 900px) 100vw, 50vw';

const FAQ: FaqItem[] = [
  { q: 'Do I have to charge the Combat?', a: <>No. If you never plug it in, the petrol engine keeps the battery topped up and it drives like a hybrid. Charging regularly is what gives you the low running costs of electric driving.</> },
  { q: 'Can I charge it at home?', a: <>Yes. The 3.3 kW portable charger that comes with the car works from a suitable home socket and charges fully in about 7.5 hours. For faster charging, the 7.2 kW wall charger is available as an accessory and takes about 3 hours.</> },
  { q: 'What happens when the battery runs out?', a: <>Nothing dramatic. The Combat switches to hybrid mode and keeps going on petrol, recharging the battery as you drive and every time you slow down.</> },
  { q: 'What is the difference between JX 5 and JX 7?', a: <>Both share the same powertrain, range and core safety. The JX 7 adds L2+ ADAS with 24 functions, the panoramic sunroof, 12 Sony speakers, co-driver seat ventilation, ambient lighting and a front dashcam. <a href="#variants">See the comparison</a>.</> },
  { q: 'When can I get delivery?', a: <>JSW Motors expects deliveries to begin in mid-January 2027. Talk to our team for the latest timeline for your variant and colour.</> },
  { q: 'What is the on-road price in Thane?', a: <>It depends on the variant, registration and insurance. <a href="#register">Book a test drive</a> or call us and we will send you an exact quote.</> },
];

const NotAvailable = () => <td className="no"><span className="sr">Not available</span></td>;

/** The section menu on the right edge, in page order. */
const SECTIONS: NavSection[] = [
  { id: 'hero', label: 'Combat' },
  { id: 'glance', label: 'Highlights' },
  { id: 'phev', label: 'PHEV' },
  { id: 'colours', label: 'Colours' },
  { id: 'inside', label: 'Design' },
  { id: 'drive', label: 'Performance' },
  { id: 'safety', label: 'Safety' },
  { id: 'space', label: 'Space' },
  { id: 'variants', label: 'Variants' },
  { id: 'own', label: 'Ownership' },
  { id: 'faq', label: 'FAQ' },
  { id: 'register', label: 'Test Drive' },
];

export default function CombatPage() {
  return (
    <>
      <SiteHeader page="combat" registerHref="#register" startsOnDark vignette={false} />
      {/* Opening: a small window onto the centre of the hero that opens to full screen (CSS only, see combat.css). */}
      <div className="intro wide" aria-hidden="true"><i></i><span>Mobility, reimagined.</span><span>Now in Thane and Kalyan.</span></div>

      <SectionNav sections={SECTIONS} />

      <main>
        {/* 1 · HERO */}
        <section id="hero">
          <div className="hero-video" aria-hidden="true">
            <Image src="/assets/combat/ext-nilgiri-green.webp" alt="" width={2000} height={1126} sizes="100vw" quality={85} preload />
          </div>
          <div className="in">
            <h1 className="wide"><span className="mask"><span style={d(200)}>JSW Combat.</span></span></h1>
            <p className="sub" data-r="" style={d(700)}>The plug-in hybrid SUV from JSW Motors. Now at our showrooms in Thane and Kalyan.</p>
            <p className="hero-price" data-r="" style={d(850)}>Ex-showroom from<b>₹40,99,000*</b></p>
            <div className="btns" data-r="" style={d(1000)}>
              <a className="btn solid" href="#register">Book a test drive <ArrowLong /></a>
              <a className="btn ghost" href={BROCHURE} target="_blank" rel="noopener">Brochure <svg className="dl" viewBox="0 0 16 16" aria-hidden="true"><path d="M8 2v9M4 7.5 8 11.5l4-4M3 14h10" /></svg></a>
            </div>
            <div className="byline" data-r="" style={d(1200)}>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/gmg-logo.png" alt="Gautam Modi Group" width="374" height="337" /><i></i>
              <span>Brought to you by<b>Gautam Modi Group</b></span>
            </div>
          </div>
        </section>

        {/* 2 · AT A GLANCE */}
        <section id="glance">
          <div className="in">
            <div className="sec-head">
              <h2 className="wide" data-r="" style={d(100)}>The Combat at a glance.</h2>
              <p className="lead" data-r="" style={d(200)}>A boxy, go-anywhere SUV with an electric heart. Quiet and cheap to run in the city, strong and unhurried on the highway.</p>
            </div>
            <div className="nums">
              <div data-r="" style={d(200)}><b>359<small>PS</small></b><span>Combined power, with 590 Nm of torque</span></div>
              <div data-r="" style={d(280)}><b>89<small>km</small></b><span>On electricity alone</span></div>
              <div data-r="" style={d(360)}><b>1,100+<small>km</small></b><span>Combined range on a full tank and charge</span></div>
              <div data-r="" style={d(440)}><b>700<small>mm</small></b><span>Water wading, with a live depth display</span></div>
              <div data-r="" style={d(520)}><b>580<small>L</small></b><span>Boot space, up to 1,494 L with seats folded</span></div>
            </div>
          </div>
        </section>

        {/* 3 · PHEV */}
        <section id="phev">
          <div className="in">
            <h2 className="wide" data-r="" style={d(100)}>Charge at home. Drive anywhere.</h2>
            <div className="split">
              <div>
                <p className="lead" data-r="" style={d(150)}>The Combat pairs an 18.4 kWh battery with a 1.5-litre turbo petrol engine. Charge it overnight and most weekday driving costs you very little. Head out of town and the engine takes over, with no stops to wait for a charger.</p>
                <div className="modes" data-r="" style={{ ...d(250), marginTop: '28px' }}>
                  <div><h3>EV mode</h3><p>Runs on the battery alone for up to 89 km. Silent, smooth and ideal for the daily commute.</p></div>
                  <div><h3>Hybrid mode</h3><p>When the battery runs low, engine and motor work together and the engine tops the battery back up.</p></div>
                  <div><h3>Regeneration</h3><p>Three levels of regenerative braking turn slowing down into charge.</p></div>
                </div>
              </div>
              <div className="pic" data-r="" style={d(200)}><Image src="/assets/combat/phev.webp" alt="White JSW Combat parked beside a fuel pump in an open meadow at sunset" width={2000} height={1126} sizes={HALF} quality={85} /></div>
            </div>
            <div className="charge" data-r="" style={d(150)}>
              <h3>Charging times</h3>
              <ul>
                <li><b>About 20 min</b><span>30% to 80% on a DC fast charger, up to 40 kW</span></li>
                <li><b>About 3 hrs</b><span>0% to 100% on the 7.2 kW wall charger</span></li>
                <li><b>About 7.5 hrs</b><span>0% to 100% on the 3.3 kW portable charger, included as standard</span></li>
              </ul>
              <p className="fine">The 7.2 kW wall charger and DC fast charging are available as accessories. Actual charging times depend on the charger, battery temperature and power supply.</p>
            </div>
          </div>
        </section>

        {/* 4 · COLOURS */}
        <section id="colours">
          <div className="in">
            <div className="sec-head">
              <h2 className="wide" data-r="" style={d(100)}>Pick your colour.</h2>
              <p className="lead" data-r="" style={d(200)}>Five shades named after India’s high places. Come and see them in person at the showroom.</p>
            </div>
            <ColourPicker />
          </div>
        </section>

        {/* 5 · INSIDE */}
        <section id="inside">
          <div className="in">
            <h2 className="wide" data-r="" style={d(100)}>Rugged outside. Refined inside.</h2>
            <div className="split rev">
              <TrimPicker />
              <ul className="feats" data-r="" style={d(200)}>
                <li><b>39.62 cm touchscreen</b><span>Every vehicle and cabin control in one place, with Android Auto and Apple CarPlay.</span></li>
                <li><b>26.03 cm digital cluster</b><span>Shows the information you choose, including a live ADAS view.</span></li>
                <li><b>“Hello JSW” voice control</b><span>Works from all four seats, for climate, sunroof, media and more.</span></li>
                <li><b>Ventilated, powered seats</b><span>10-way driver’s seat with memory and lumbar support.</span></li>
                <li><b>Panoramic sunroof</b><span>Heat-insulated and voice-operated. JX 7.</span></li>
                <li><b>12 Sony speakers</b><span>With active noise reduction. JX 7; the JX 5 has 8 speakers.</span></li>
                <li><b>Dual-zone climate control</b><span>With rear AC vents, and parking AC for pets and children.</span></li>
                <li><b>JSW Drive app</b><span>15+ remote functions, from pre-cooling the cabin to checking charge.</span></li>
              </ul>
            </div>
          </div>
        </section>

        {/* 6 · DRIVE */}
        <section id="drive">
          <div className="in">
            <h2 className="wide" data-r="" style={d(100)}>Built for every road.</h2>
            <div className="split">
              <ul className="feats" data-r="" style={d(200)}>
                <li><b>1.5L turbo GDI petrol + electric motor</b><span>359 PS and 590 Nm combined, through a 3-speed dedicated hybrid transmission.</span></li>
                <li><b>Drive modes</b><span>Eco, Normal and Sport, plus a Snow mode for slippery surfaces.</span></li>
                <li><b>205 mm ground clearance</b><span>Speed breakers, broken roads and kerbs, handled.</span></li>
                <li><b>700 mm water wading</b><span>A real-time depth display shows what you are driving into. Useful in a Mumbai monsoon.</span></li>
                <li><b>R20 alloy wheels</b><span>255/55 R20 tyres, MacPherson front and multi-link rear suspension.</span></li>
                <li><b>Power to go</b><span>Vehicle-to-load supplies up to 3.3 kW to run appliances on a camping trip.</span></li>
              </ul>
              <div className="pic" data-r="" style={d(200)}><Image src="/assets/combat/performance.webp" alt="Green JSW Combat in motion, seen from the rear" width={2000} height={1127} sizes={HALF} quality={85} /></div>
            </div>
            <p className="fine" data-r="">Vehicle-to-load cable and 7.2 kW wall charger are sold separately as accessories.</p>
          </div>
        </section>

        {/* 7 · SAFETY */}
        <section id="safety">
          <div className="in">
            <div className="sec-head">
              <h2 className="wide" data-r="" style={d(100)}>Safety, all around.</h2>
              <p className="lead" data-r="" style={d(200)}>A strong steel body and a full set of driver assists, standard on both variants.</p>
            </div>
            <div className="cells">
              <div data-r="" style={d(200)}><b>24</b><h3>L2+ ADAS functions</h3><p>Adaptive cruise, lane keeping, traffic jam assist and automatic emergency braking for cars, pedestrians and cyclists. JX 5 has 19.</p></div>
              <div data-r="" style={d(280)}><b>540°</b><h3>Surround camera</h3><p>A bird’s-eye view with a see-through underbody, for tight parking and rough ground.</p></div>
              <div data-r="" style={d(360)}><b>6</b><h3>Airbags</h3><p>Front, front side and full-length curtain airbags.</p></div>
              <div data-r="" style={d(200)}><b>70%</b><h3>High-strength steel</h3><p>A reinforced backbone where it matters most.</p></div>
              <div data-r="" style={d(280)}><b>IP68</b><h3>Battery protection</h3><p>Tested for 48 hours under 1 m of water, in an aluminium alloy casing.</p></div>
              <div data-r="" style={d(360)}><b>ESP</b><h3>Stability control</h3><p>With ABS, EBD, traction control, hill hold, hill descent and auto hold.</p></div>
            </div>
          </div>
        </section>

        {/* 8 · SPACE */}
        <section id="space">
          <div className="in">
            <div className="sec-head">
              <h2 className="wide" data-r="" style={d(100)}>Room for the whole weekend.</h2>
              <p className="lead" data-r="" style={d(200)}>Five seats, a flat-folding 60:40 rear bench and more than 50 storage spaces. Pack for Lonavala and still have room.</p>
            </div>
            <div className="wide-pic" data-r="" style={d(200)}><Image src="/assets/combat/boot.webp" alt="Green JSW Combat with its side-hinged tailgate open, luggage inside, beside the Bandra-Worli Sea Link at dusk" width={2000} height={1125} sizes="(max-width: 1500px) 100vw, 1500px" quality={85} /></div>
            <div className="nums">
              <div data-r="" style={d(200)}><b>580<small>L</small></b><span>Boot space</span></div>
              <div data-r="" style={d(280)}><b>1,494<small>L</small></b><span>With the rear seats folded</span></div>
              <div data-r="" style={d(360)}><b>50+</b><span>Storage spaces, some temperature-controlled</span></div>
              <div data-r="" style={d(440)}><b>2,800<small>mm</small></b><span>Wheelbase, for real rear legroom</span></div>
            </div>
          </div>
        </section>

        {/* 9 · VARIANTS */}
        <section id="variants">
          <div className="in">
            <div className="sec-head">
              <h2 className="wide" data-r="" style={d(100)}>Two variants. One powertrain.</h2>
              <p className="lead" data-r="" style={d(200)}>Both get the same 359 PS plug-in hybrid, 89 km electric range, R20 wheels and 540° camera. Here is what the JX 7 adds.</p>
            </div>
            <div className="vt-wrap" data-r="" style={d(200)}>
              <table className="vt">
                <thead><tr><th scope="col"><span className="sr">Feature</span></th><th scope="col"><b>JX 5</b></th><th scope="col"><b>JX 7</b></th></tr></thead>
                <tbody>
                  <tr><th scope="row">Driver assistance</th><td>L2 ADAS, 19 functions</td><td>L2+ ADAS, 24 functions</td></tr>
                  <tr><th scope="row">Blind spot, rear cross traffic and door open warnings</th><NotAvailable /><td>Yes</td></tr>
                  <tr><th scope="row">Panoramic sunroof</th><NotAvailable /><td>Yes, heat-insulated</td></tr>
                  <tr><th scope="row">Sound system</th><td>8 speakers</td><td>12 Sony speakers</td></tr>
                  <tr><th scope="row">Co-driver seat ventilation and memory</th><NotAvailable /><td>Yes</td></tr>
                  <tr><th scope="row">Ambient lighting</th><NotAvailable /><td>Multicolour, synced to music</td></tr>
                  <tr><th scope="row">Front dashcam</th><NotAvailable /><td>1080p</td></tr>
                  <tr><th scope="row">Gear selector</th><td>Leatherette</td><td>Illuminated crystal</td></tr>
                  <tr className="both"><th scope="row">Powertrain, range, safety and size</th><td>Same on both</td><td>Same on both</td></tr>
                </tbody>
              </table>
            </div>
            <p className="fine" data-r="">Ask us for the price of each variant. Full specifications are in the <a href={BROCHURE} target="_blank" rel="noopener">JSW Motors brochure</a>.</p>
          </div>
        </section>

        {/* 10 · OWNERSHIP */}
        <section id="own">
          <div className="in">
            <div className="sec-head">
              <h2 className="wide" data-r="" style={d(100)}>Looked after for years.</h2>
              <p className="lead" data-r="" style={d(200)}>JSW Motors backs every Combat with long cover, and our Thane workshop takes care of the rest.</p>
            </div>
            <div className="own">
              <article className="place" data-r="" style={d(200)}><span className="tag">Warranty</span><h3 className="wide"><b>5 years</b>Vehicle warranty</h3><p>Or 1,50,000 km, whichever comes first, for personal registrations.</p></article>
              <article className="place" data-r="" style={d(280)}><span className="tag">Battery</span><h3 className="wide"><b>8 years</b>Battery and motor</h3><p>Or 1,50,000 km on the high-voltage battery, drive motor and chargers.</p></article>
              <article className="place" data-r="" style={d(360)}><span className="tag">On the road</span><h3 className="wide"><b>24×7</b>Roadside assistance</h3><p>Free for 5 years. Call 1800-234-1033 or press the SOS button in the car.</p></article>
              <article className="place" data-r="" style={d(440)}><span className="tag">Service</span><h3 className="wide"><b>Thane</b>Our workshop</h3><p>JSW Motors Modi Thane, Unit S, Kothari Compound, Manpada, Thane West.</p></article>
            </div>
            <div className="links-row" data-r="" style={d(300)}>
              <a href="https://www.jswmotors.com/jsw-motors-limited-new-vehicle-warranty" target="_blank" rel="noopener">Warranty terms<ArrowOut /></a>
              <a href="https://www.jswmotors.com/rsa-service" target="_blank" rel="noopener">Roadside assistance<ArrowOut /></a>
              <a href="https://www.jswmotors.com/vehicle-care-guide" target="_blank" rel="noopener">Vehicle care guide<ArrowOut /></a>
            </div>
          </div>
        </section>

        {/* 11 · FAQ */}
        <section id="faq">
          <div className="in">
            <div className="side">
              <h2 className="wide" data-r="" style={d(100)}>Questions, answered.</h2>
              <p className="lead" data-r="" style={d(200)}>Something else on your mind? Call us on <a href={PHONE.href}>{PHONE.label}</a>.</p>
            </div>
            <Faq items={FAQ} />
          </div>
        </section>

        {/* 12 · BOOK A TEST DRIVE (keeps the id "register" so existing links still work) */}
        <section id="register">
          <div className="in">
            <div className="reg-head">
              <h2 className="wide" data-r="" style={d(100)}>Book a Test Drive.</h2>
              <p className="lead" data-r="" style={d(150)}>Leave your details, choose your showroom and our team will call you to arrange your drive in the JSW Combat.</p>
            </div>
            <LeadForm source="combat-page" ask="showroom" submitLabel="Book a Test Drive" formDelay={300}
              success={{ title: 'Thank you.', text: 'We’ve received your request. Our team will call you to arrange your test drive.' }} />
            <div className="book-side" data-r="" style={d(250)}>
              <div className="stop"><span>Showroom</span><h3 className="wide">JSW Motors Modi Thane</h3><p>Times Square, Plot no. A11, B17, LBS Marg, near Raheja Gardens, Thane 400604</p><a href={MAPS.thane} target="_blank" rel="noopener noreferrer">Get directions</a></div>
              <div className="stop"><span>Showroom</span><h3 className="wide">JSW Motors Modi Kalyan</h3><p>Atlantic, Kalyan-Bhiwandi Road, near Ved Hospital, Kon, Kalyan 421311</p><a href={MAPS.kalyan} target="_blank" rel="noopener noreferrer">Get directions</a></div>
              <p className="call">Prefer to talk?<a href={PHONE.href}>{PHONE.label}</a></p>
            </div>
          </div>
        </section>

        {/* 13 · CLOSING + FOOTER */}
        <CloseSection>
          <h2 className="wide" data-r="">The Combat is here.</h2>
          <p data-r="" style={d(250)}>JSW Motors, brought closer to you by Gautam Modi Group.</p>
          <p className="disc" data-r="" style={d(300)}>*Ex-showroom price as announced by JSW Motors. On-road price includes registration, insurance and other charges, and varies by variant and city. Specifications, features and colours are from JSW Motors and may change without notice. Some features are variant-specific or sold as accessories. Images are for illustration.</p>
        </CloseSection>
      </main>

      <PageMotion page="combat" />
    </>
  );
}
