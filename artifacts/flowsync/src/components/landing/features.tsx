import { motion } from "framer-motion";
import { Zap, BarChart3, Workflow, Users, CheckCircle2, Shield } from "lucide-react";

const features = [
  {
    icon: <Zap className="h-6 w-6 text-chart-1" />,
    title: "Lightning Fast Tasks",
    description: "Create, assign, and resolve issues with keyboard-first shortcuts and zero latency.",
  },
  {
    icon: <BarChart3 className="h-6 w-6 text-chart-2" />,
    title: "Real-time Analytics",
    description: "Visualize team velocity, burn-down rates, and bottleneck insights instantly.",
  },
  {
    icon: <Workflow className="h-6 w-6 text-chart-3" />,
    title: "Visual Automations",
    description: "Build complex workflows visually. Trigger actions based on events without coding.",
  },
  {
    icon: <Users className="h-6 w-6 text-chart-4" />,
    title: "Seamless Collaboration",
    description: "Multiplayer editing, inline threads, and tight integration with your Git providers.",
  },
  {
    icon: <CheckCircle2 className="h-6 w-6 text-chart-5" />,
    title: "Smart Triage",
    description: "AI-assisted issue categorization and duplicate detection keeps your backlog clean.",
  },
  {
    icon: <Shield className="h-6 w-6 text-primary" />,
    title: "Enterprise Grade",
    description: "SSO, role-based access control, and SOC2 compliance built in from day one.",
  }
];

export function Features() {
  return (
    <section id="features" className="py-24 bg-muted/30">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Everything you need. Nothing you don't.</h2>
          <p className="text-lg text-muted-foreground">
            FlowSync replaces fragmented tools with a unified, opinionated system designed for speed.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-card border rounded-2xl p-8 hover:shadow-lg transition-shadow"
            >
              <div className="w-12 h-12 rounded-xl bg-muted flex items-center justify-center mb-6">
                {feature.icon}
              </div>
              <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
              <p className="text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
