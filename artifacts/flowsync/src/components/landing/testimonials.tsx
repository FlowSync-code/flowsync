import { motion } from "framer-motion";

const testimonials = [
  {
    quote: "FlowSync completely transformed how our engineering team operates. The automations save us hours every week, and the interface is incredibly fast.",
    author: "Sarah Chen",
    role: "VP of Engineering, Quantum",
    avatar: "S"
  },
  {
    quote: "Finally, a tool that designers and developers both love using. The visual workflows make complex processes simple to understand.",
    author: "Marcus Rodriguez",
    role: "Head of Product, Nexus",
    avatar: "M"
  },
  {
    quote: "We migrated 200 people to FlowSync over a weekend. The transition was flawless, and team velocity increased by 30% in the first month.",
    author: "Elena Vasileva",
    role: "CTO, Zephyr",
    avatar: "E"
  }
];

export function Testimonials() {
  return (
    <section id="customers" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Loved by the best teams.</h2>
          <p className="text-lg text-muted-foreground">
            Don't just take our word for it. Hear from the teams building the future with FlowSync.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border rounded-2xl p-8 shadow-sm"
            >
              <div className="mb-6 flex gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-500 fill-current" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-lg leading-relaxed text-foreground mb-8">"{item.quote}"</p>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-primary/20 text-primary flex items-center justify-center font-bold text-lg">
                  {item.avatar}
                </div>
                <div>
                  <div className="font-semibold text-foreground">{item.author}</div>
                  <div className="text-sm text-muted-foreground">{item.role}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
