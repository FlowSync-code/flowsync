import { motion } from "framer-motion";

const companies = [
  "Acme Corp", "Nexus", "Quantum", "Zephyr", "Starlight", "Horizon", "Acme Corp", "Nexus"
];

export function Logos() {
  return (
    <section className="py-12 border-y bg-muted/10 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6 mb-8 text-center">
        <p className="text-sm font-medium text-muted-foreground uppercase tracking-widest">
          Trusted by the world's most innovative teams
        </p>
      </div>
      
      <div className="relative flex overflow-x-hidden">
        <div className="animate-marquee whitespace-nowrap flex items-center">
          {companies.map((company, i) => (
            <span key={i} className="mx-12 text-2xl font-bold text-muted-foreground/30 uppercase tracking-widest">
              {company}
            </span>
          ))}
          {companies.map((company, i) => (
            <span key={`dup-${i}`} className="mx-12 text-2xl font-bold text-muted-foreground/30 uppercase tracking-widest">
              {company}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
