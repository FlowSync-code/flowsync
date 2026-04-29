import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const tiers = [
  {
    name: "Starter",
    price: "$0",
    description: "Perfect for small teams and startups just getting off the ground.",
    features: [
      "Up to 3 users",
      "Unlimited tasks",
      "Basic analytics",
      "Community support",
      "14-day history"
    ],
    cta: "Start Free",
    highlighted: false
  },
  {
    name: "Pro",
    price: "$12",
    period: "/user/month",
    description: "For growing teams that need more power and automation.",
    features: [
      "Everything in Starter",
      "Unlimited users",
      "Advanced automations",
      "Custom views",
      "Priority support",
      "Unlimited history"
    ],
    cta: "Start 14-day trial",
    highlighted: true
  },
  {
    name: "Enterprise",
    price: "Custom",
    description: "Advanced security and control for large organizations.",
    features: [
      "Everything in Pro",
      "SSO & SAML",
      "Dedicated success manager",
      "Custom contracts",
      "Audit logs",
      "On-premise deployment options"
    ],
    cta: "Contact Sales",
    highlighted: false
  }
];

export function Pricing() {
  return (
    <section id="pricing" className="py-24 bg-background border-t">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Simple, transparent pricing.</h2>
          <p className="text-lg text-muted-foreground">
            Start for free, upgrade when you need to. No hidden fees.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {tiers.map((tier, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className={`flex flex-col p-8 rounded-3xl border relative ${
                tier.highlighted 
                  ? "bg-card shadow-xl ring-2 ring-primary scale-100 md:scale-105 z-10" 
                  : "bg-background/50 shadow-sm"
              }`}
            >
              {tier.highlighted && (
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 px-3 py-1 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-full">
                  Most Popular
                </div>
              )}
              
              <div className="mb-8">
                <h3 className="text-2xl font-bold mb-2">{tier.name}</h3>
                <p className="text-muted-foreground text-sm">{tier.description}</p>
              </div>
              
              <div className="mb-8">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-bold tracking-tight">{tier.price}</span>
                  {tier.period && <span className="text-muted-foreground">{tier.period}</span>}
                </div>
              </div>
              
              <ul className="space-y-4 mb-8 flex-1">
                {tier.features.map((feature, j) => (
                  <li key={j} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-primary shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              
              <Button 
                variant={tier.highlighted ? "default" : "outline"} 
                className={`w-full rounded-full h-12 ${tier.highlighted ? 'text-base' : ''}`}
              >
                {tier.cta}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
