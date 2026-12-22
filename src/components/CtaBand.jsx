import { ArrowRight } from 'lucide-react';
import { Link, Reveal } from './ui.jsx';

export default function CtaBand() {
  return (
    <section className="relative overflow-hidden bg-night text-white">
      {[8, 22, 41, 63, 78, 91].map((x, i) => <span key={x} aria-hidden="true" style={{ left: `${x}%`, width: 8 + (i % 3) * 7, height: 8 + (i % 3) * 7, animationDelay: `${i * -1.3}s` }} className="absolute -bottom-6 animate-[bubble_7s_linear_infinite] rounded-full border border-leaf/60" />)}
      <Reveal className="wrap relative flex flex-wrap items-center justify-between gap-6 py-14">
        <h2 className="max-w-lg text-2xl font-bold md:text-3xl">Send a brief and we will come back with a production plan.</h2>
        <div>
          <p className="mb-3 max-w-xs text-sm text-white/60">Tell us the product, format and quantity you have in mind.</p>
          <Link to="/request-a-quote" className="btn-light">Start a manufacturing brief<ArrowRight size={15} /></Link>
        </div>
      </Reveal>
    </section>
  );
}
