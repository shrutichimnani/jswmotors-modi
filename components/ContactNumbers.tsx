import { PHONE, WHATSAPP } from '@/lib/locations';

/** Footer line that says which number is for calls and which is for WhatsApp. */
export default function ContactNumbers() {
  return (
    <div className="foot-nums">
      <a href={PHONE.href}><span>Call</span> {PHONE.label}</a>
      <a href={WHATSAPP.href} target="_blank" rel="noopener noreferrer"><span>WhatsApp</span> {WHATSAPP.label}</a>
    </div>
  );
}
