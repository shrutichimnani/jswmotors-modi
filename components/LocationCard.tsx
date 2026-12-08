import { ArrowOut } from './icons';
import { d } from '@/lib/reveal';

type Props = { variant: 'place' | 'loc'; tag: string; name: string; sub: string; address: string; maps: string; delay: number };

/** A showroom or workshop card with its address and a directions link. */
export default function LocationCard({ variant, tag, name, sub, address, maps, delay }: Props) {
  return (
    <article className={variant} data-r="" style={d(delay)}>
      <span className="tag">{tag}</span>
      <h3 className="wide">{name}<small>{sub}</small></h3>
      <address>{address}</address>
      <a className="directions" href={maps} target="_blank" rel="noopener noreferrer">Get directions<ArrowOut /></a>
    </article>
  );
}
