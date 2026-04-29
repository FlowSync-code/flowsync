import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, Workflow, BarChart2 } from "lucide-react";

const tabs = [
  {
    id: "tasks",
    label: "Task Management",
    icon: <CheckCircle2 className="w-4 h-4" />,
    title: "Precision task management for focused execution.",
    description: "Write issues fast, categorize automatically, and track progress without the bloat. Keyboard shortcuts for everything.",
    color: "bg-primary"
  },
  {
    id: "automations",
    label: "Automations",
    icon: <Workflow className="w-4 h-4" />,
    title: "Put repetitive work on autopilot.",
    description: "Visually build conditional logic to auto-assign reviewers, close stale issues, and sync with GitHub seamlessly.",
    color: "bg-chart-2"
  },
  {
    id: "analytics",
    label: "Analytics",
    icon: <BarChart2 className="w-4 h-4" />,
    title: "Know exactly where your team stands.",
    description: "Beautiful out-of-the-box dashboards that show velocity, bug rates, and time-to-resolution.",
    color: "bg-chart-4"
  }
];

export function ProductShowcase() {
  const [activeTab, setActiveTab] = useState(tabs[0].id);

  return (
    <section className="py-24 overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">A system that adapts to you.</h2>
          <p className="text-lg text-muted-foreground">
            Switch contexts without switching apps. Everything flows together.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 items-center">
          <div className="lg:w-1/3 w-full space-y-4">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full text-left p-6 rounded-2xl transition-all ${
                  activeTab === tab.id 
                    ? "bg-card border shadow-md" 
                    : "hover:bg-muted/50 border border-transparent"
                }`}
              >
                <div className="flex items-center gap-3 mb-3">
                  <div className={`p-2 rounded-lg ${activeTab === tab.id ? tab.color + ' text-white' : 'bg-muted text-muted-foreground'}`}>
                    {tab.icon}
                  </div>
                  <h3 className={`font-semibold ${activeTab === tab.id ? 'text-foreground' : 'text-muted-foreground'}`}>
                    {tab.label}
                  </h3>
                </div>
                <h4 className="text-lg font-medium mb-2">{tab.title}</h4>
                <p className="text-sm text-muted-foreground line-clamp-2">{tab.description}</p>
              </button>
            ))}
          </div>

          <div className="lg:w-2/3 w-full relative h-[400px] md:h-[500px] rounded-2xl border bg-muted/20 overflow-hidden shadow-xl">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3 }}
                className="absolute inset-0 p-8"
              >
                {activeTab === "tasks" && (
                  <div className="h-full bg-card rounded-xl border shadow-sm p-6 flex flex-col">
                    <div className="flex justify-between items-center mb-6">
                      <div className="w-32 h-6 bg-muted rounded" />
                      <div className="w-20 h-8 bg-primary rounded" />
                    </div>
                    <div className="space-y-3">
                      {[1, 2, 3, 4].map(i => (
                        <div key={i} className="p-4 border rounded-lg flex items-center gap-4">
                          <div className="w-4 h-4 rounded-full border-2 border-muted-foreground" />
                          <div className="flex-1 space-y-2">
                            <div className="w-3/4 h-4 bg-muted rounded" />
                            <div className="w-1/4 h-3 bg-muted/50 rounded" />
                          </div>
                          <div className="w-8 h-8 rounded-full bg-muted" />
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                
                {activeTab === "automations" && (
                  <div className="h-full bg-card rounded-xl border shadow-sm p-6 relative overflow-hidden">
                    <div className="absolute top-1/4 left-1/4 w-32 h-16 bg-muted rounded-lg border-2 border-chart-2 flex items-center justify-center">Trigger</div>
                    <div className="absolute top-1/2 left-1/2 w-40 h-16 bg-muted rounded-lg border-2 border-chart-4 flex items-center justify-center">Action</div>
                    <div className="absolute top-[35%] left-[35%] w-1 h-16 bg-border rotate-45 transform origin-top-left" />
                  </div>
                )}

                {activeTab === "analytics" && (
                  <div className="h-full bg-card rounded-xl border shadow-sm p-6 flex flex-col">
                    <div className="grid grid-cols-3 gap-4 mb-8">
                      {[1, 2, 3].map(i => (
                        <div key={i} className="p-4 bg-muted/30 rounded-lg">
                          <div className="w-16 h-4 bg-muted mb-2 rounded" />
                          <div className="w-24 h-8 bg-foreground/20 rounded" />
                        </div>
                      ))}
                    </div>
                    <div className="flex-1 bg-muted/20 rounded-lg border flex items-end p-4 gap-2">
                       {[40, 60, 30, 80, 50, 90, 70, 100].map((h, i) => (
                         <div key={i} className="flex-1 bg-chart-1/80 rounded-t" style={{ height: `${h}%` }} />
                       ))}
                    </div>
                  </div>
                )}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
