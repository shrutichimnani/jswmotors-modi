import type { Metadata } from 'next';
import Image from 'next/image';
import type { CSSProperties, ReactNode } from 'react';
import '../styles/about.css';
import SiteHeader from '@/components/SiteHeader';
import CloseSection from '@/components/SiteFooter';
import PageMotion from '@/components/PageMotion';
import { ArrowLong } from '@/components/icons';
import { d } from '@/lib/reveal';
import { mainViewport } from '@/lib/site';

export const metadata: Metadata = {
  title: 'About Us | JSW Motors × Gautam Modi Group',
  description: "Gautam Modi Group brings nearly a century of automotive heritage to JSW Motors, the JSW Group's entry into next-generation passenger mobility.",
};
export const viewport = mainViewport;

const MANIFESTO = 'Since 1932 the Modi family has been in the business of moving India. What began as Modi Auto Corporation in Gwalior grew into Gautam Modi Group, one of Mumbai’s most trusted automotive families. Today we bring that experience to *JSW Motors*, so the next generation of mobility arrives with a name you already know.';

/** Splits the manifesto into words that light up as you scroll; *text* is highlighted. */
function manifestoWords(text: string): ReactNode[] {
  let k = 0;
  return text.split(/(\*[^*]+\*)/).flatMap(chunk => {
    const hl = chunk.startsWith('*');
    const t = hl ? chunk.slice(1, -1) : chunk;
    return t.split(/(\s+)/).map(w => (w.trim() ? <span key={k++} className={hl ? 'w hl' : 'w'}>{w}</span> : w));
  });
}

const VALUES = [
  { tag: 'Customer first', title: 'Grandiose Experience', text: 'Every visit should feel meaningful, with recognition, genuine care and service that goes further than expected.', pair: <><b>Compassion</b></> },
  { tag: 'Growth', title: 'Exploring New Horizons', text: 'From Gwalior to Mumbai, from two-wheelers to electric cars, we keep moving towards what comes next.', pair: <><b>Courage</b> &amp; <b>Agility</b></> },
  { tag: 'People', title: 'Nurturing Talents', text: 'Our people are the brand. We invest in them, so they can look after you.', pair: <><b>Collaboration</b></> },
  { tag: 'Discipline', title: 'Process with Tenacity', text: 'Strong processes turn good intentions into consistent action, at every showroom and every service bay.', pair: <><b>Commitment</b></> },
];

const LEADERS = [
  { name: 'Late Shri Chimanlal Modi', role: 'Founder, Modi Auto Corporation', text: 'Founded Modi Auto Corporation in Gwalior in 1932 and set the family’s course in automobiles.', src: '/assets/about/chimanlal-modi.jpg', w: 928, h: 1120, alt: 'Portrait of the late Shri Chimanlal Modi', founder: true },
  { name: 'Gautam Chimanlal Modi', role: 'Managing Director', text: 'Over 36 years in the automobile industry. A mechanical engineer who built the group from its Hyundai beginnings in Mumbai.', src: '/assets/about/gautam-modi.jpg', w: 1080, h: 1355, alt: 'Portrait of Gautam Chimanlal Modi' },
  { name: 'Nidhi Modi Chheda', role: 'Director', text: 'Over 16 years in the automobile sector, helping lead the group’s growth into new brands and electric mobility.', src: '/assets/about/nidhi-modi-chheda.jpg', w: 683, h: 854, alt: 'Portrait of Nidhi Modi Chheda' },
];

export default function AboutPage() {
  return (
    <>
      <SiteHeader page="about" registerHref="/#register" startsOnDark={false} />

      <main>
        {/* 1 · HERO */}
        <section id="hero" className="scene pin" style={{ height: '100vh' }}>
          <div className="stage">
            <div className="hero-copy">
              {/* eslint-disable @next/next/no-img-element -- logos, sized and recoloured by CSS */}
              <div className="lock"><img src="/assets/gmg-logo.png" alt="Gautam Modi Group" width="374" height="337" /><span aria-hidden="true">×</span><img src="/assets/jsw-motors-logo.png" alt="JSW Motors" width="2000" height="294" /></div>
              {/* eslint-enable @next/next/no-img-element */}
              <div>
                <h1 className="wide">
                  <span className="mask"><span style={d(500)}>Two legacies.</span></span>{' '}
                  <span className="mask"><span style={d(680)}>One road ahead.</span></span>
                </h1>
              </div>
              <aside data-r="" style={d(1100)}><b>Gautam Modi Group × JSW Motors</b>Nearly a century of putting India on wheels, now joined to the JSW Group’s boldest new venture.</aside>
            </div>
          </div>
        </section>

        {/* 2 · MANIFESTO */}
        <section id="manifesto" className="scene pin" style={{ height: '160vh' }}>
          <div className="stage">
            <div className="mani">
              <p id="maniText">{manifestoWords(MANIFESTO)}</p>
            </div>
          </div>
        </section>

        {/* 3 · PEOPLE */}
        <section id="people" className="scene pin" style={{ height: '175vh' }}>
          <div className="stage">
            <div className="photo" id="photo"><Image src="/assets/about/gmg-group.jpg" alt="The Gautam Modi Group team gathered together" width={1920} height={1280} sizes="100vw" quality={85} preload /></div>
            <div className="frame-label" id="frameLabel">The people behind the promise</div>
            <div className="people-copy" id="peopleCopy">
              <h2 className="wide" data-x="">3,500+ people. One family.</h2>
              <p className="lead" data-x="">From the showroom floor to the service bay, the GMG team grew from a hundred people to over 3,500. They will be the ones who welcome you to JSW Motors.</p>
            </div>
          </div>
        </section>

        {/* 4 · NUMBERS */}
        <section id="numbers" className="scene">
          <div className="in">
            <h2 className="wide" data-r="" style={d(120)}>Experience you can count on.</h2>
            <div className="stats">
              <div className="stat" data-r="" style={d(200)}><span className="k">Heritage</span><b>Nearly a century in motion</b><p>The Modi family has been in the automobile business since the days of Modi Auto Corporation in Gwalior.</p></div>
              <div className="stat" data-r="" style={d(320)}><span className="k">People</span><b>A team that feels like family</b><p>Trained specialists across sales, service, insurance and finance, ready to look after every JSW Motors customer.</p></div>
              <div className="stat" data-r="" style={d(440)}><span className="k">Trust</span><b>Thousands of happy drivers</b><p>Families across the region return to us car after car, and recommend us to the people they know.</p></div>
              <div className="stat" data-r="" style={d(560)}><span className="k">Brands</span><b>Trusted by leading carmakers</b><p>Hyundai, Mahindra, Audi, Kia and MG already trust GMG to represent them. Now JSW Motors does too.</p></div>
            </div>
          </div>
        </section>

        {/* 5 · PARTNERSHIP */}
        <section id="together" className="scene">
          <div className="in">
            <div className="together-head">
              <h2 className="wide" data-r="" style={d(120)}>Built by JSW. Brought to you by GMG.</h2>
              <p className="lead" data-r="" style={d(240)}>JSW Motors brings the engineering strength of one of India’s fastest-growing conglomerates. Gautam Modi Group brings the showrooms, service and people that make ownership effortless.</p>
            </div>
            <div className="duo">
              <div className="side jsw" data-r="" style={d(200)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="logo"><img src="/assets/jsw-motors-logo.png" alt="JSW Motors" width="2000" height="294" style={{ height: '28px' }} /></div>
                <h3 className="wide">JSW Motors</h3>
                <p>Established in 2024, JSW Motors is the JSW Group’s new energy passenger vehicle company. Its first car, the JSW Combat plug-in hybrid SUV, launched in December 2026. Its vision: world-class, future-ready mobility for a more confident, self-reliant India.</p>
                <ul>
                  <li>Established<b>2024</b></li>
                  <li>Parent<b>$25B JSW Group</b></li>
                  <li>First car<b>JSW Combat plug-in hybrid SUV</b></li>
                  <li>Manufacturing<b>546-acre plant, Chhatrapati Sambhajinagar, 5 lakh cars a year</b></li>
                  <li>Group sectors<b>Steel, energy, cement, paints, sports, defence &amp; more</b></li>
                </ul>
              </div>
              <div className="joint" aria-hidden="true"><i></i><span>×</span><i></i></div>
              <div className="side gmg" data-r="" style={d(340)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <div className="logo"><img src="/assets/gmg-logo.png" alt="Gautam Modi Group" width="374" height="337" /></div>
                <h3 className="wide">Gautam Modi Group</h3>
                <p>An automotive group offering end-to-end mobility, from new and pre-owned cars to service, insurance and finance, with a network spread across the Mumbai Metropolitan Region.</p>
                <ul>
                  <li>Heritage<b>Since 1932</b></li>
                  <li>Brands<b>Hyundai, Mahindra, Audi, Kia, MG &amp; more</b></li>
                  <li>Services<b>Sales, service, insurance, pre-owned</b></li>
                  <li>Team<b>3,500+ people</b></li>
                </ul>
              </div>
            </div>
            <div className="promise">
              <div data-r="" style={d(100)}><h4>A familiar welcome</h4><p>Showroom and service teams who have been looking after Mumbai’s drivers for over two decades.</p></div>
              <div data-r="" style={d(220)}><h4>Ready for electric</h4><p>Experience with EVs across our brands, now looking after the JSW Combat plug-in hybrid at our Thane workshop.</p></div>
              <div data-r="" style={d(340)}><h4>One relationship</h4><p>From your first visit to insurance and every service visit after, one group looks after you.</p></div>
            </div>
          </div>
        </section>

        {/* 6 · VALUES */}
        <section id="values" className="scene">
          <div className="in">
            <div className="values-head">
              <div><h2 className="wide" data-r="" style={d(120)}>Values that travel well.</h2></div>
              <p className="lead" data-r="" style={d(240)}>GMG’s four values sit comfortably beside JSW’s own: Commitment, Courage, Agility, Collaboration and Compassion.</p>
            </div>
            <div className="cards">
              {VALUES.map((v, i) => (
                <article key={v.title} className="card" style={{ '--i': i } as CSSProperties}>
                  <div className="n">{String(i + 1).padStart(2, '0')}</div>
                  <div><span className="tag">{v.tag}</span><h3 className="wide">{v.title}</h3></div>
                  <div className="body"><p>{v.text}</p><p className="pair">In step with JSW’s {v.pair}</p></div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 7 · LEADERSHIP */}
        <section id="leaders" className="scene">
          <div className="in">
            <h2 className="wide" data-r="" style={d(120)}>Three generations. One standard.</h2>
            <div className="people">
              {LEADERS.map((p, i) => (
                <div key={p.name} className={p.founder ? 'person founder' : 'person'} data-r="" style={d(200 + i * 120)}>
                  <div className="ph"><Image src={p.src} width={p.w} height={p.h} alt={p.alt} sizes="(max-width: 900px) 100vw, 400px" quality={85} /></div>
                  <h3 className="wide">{p.name}</h3><span className="role">{p.role}</span><p>{p.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 8 · CLOSE + FOOTER */}
        <CloseSection className="scene">
          <h2 className="wide" data-r="">The next chapter starts here.</h2>
          <p data-r="" style={d(250)}>The JSW Combat is here. Come and meet it in Thane and Kalyan.</p>
          <div className="cta-row" data-r="" style={d(350)}>
            <a className="btn solid" href="/#register">Register interest <ArrowLong /></a>
            <a className="btn ghost" href="/combat">Explore the Combat</a>
          </div>
        </CloseSection>
      </main>

      <PageMotion page="about" />
    </>
  );
}
