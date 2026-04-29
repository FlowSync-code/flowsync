import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { ArrowRight, Play } from "lucide-react";

export function Hero() {
  return (
    <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
      {/* Abstract Background Elements */}
      <div className="absolute top-0 inset-x-0 h-[500px] overflow-hidden -z-10">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute top-20 -left-20 w-72 h-72 bg-chart-2/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-muted border text-sm font-medium mb-8"
          >
            <span className="flex h-2 w-2 rounded-full bg-primary"></span>
            Introducing FlowSync 2.0
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight text-foreground mb-6"
          >
            Work Smarter,<br className="hidden md:block" /> Ship Faster.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl"
          >
            The calm, confident operating layer for high-output product teams. 
            Unify tasks, analytics, and automations in a single precision workspace.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
          >
            <Button size="lg" className="rounded-full w-full sm:w-auto h-12 px-8 text-base group">
              Start Building Free
              <ArrowRight className="ml-2 w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </Button>
            <Button size="lg" variant="outline" className="rounded-full w-full sm:w-auto h-12 px-8 text-base">
              <Play className="mr-2 w-4 h-4 fill-current" />
              Watch Demo
            </Button>
          </motion.div>
        </div>

        {/* Hero Product Mockup */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
          className="mt-20 relative mx-auto max-w-6xl"
        >
          <div className="relative rounded-2xl md:rounded-3xl border bg-background/50 backdrop-blur-sm shadow-2xl overflow-hidden">
            {/* Mockup Header */}
            <div className="h-12 border-b flex items-center px-4 gap-2 bg-muted/30">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-destructive/60" />
                <div className="w-3 h-3 rounded-full bg-chart-4/60" />
                <div className="w-3 h-3 rounded-full bg-primary/60" />
              </div>
              <div className="mx-auto bg-background border rounded-md px-3 py-1 text-xs text-muted-foreground flex items-center gap-2">
                flowsync.app/workspace
              </div>
            </div>
            {/* Mockup Body */}
            <div className="flex h-[400px] md:h-[600px] bg-background">
              {/* Sidebar */}
              <div className="hidden md:flex w-64 border-r flex-col p-4">
                <div className="space-y-1 mb-8">
                  <div className="h-8 rounded bg-primary/10 flex items-center px-3 text-primary font-medium text-sm">Dashboard</div>
                  <div className="h-8 rounded hover:bg-muted flex items-center px-3 text-muted-foreground text-sm">Issues</div>
                  <div className="h-8 rounded hover:bg-muted flex items-center px-3 text-muted-foreground text-sm">Projects</div>
                </div>
                <div className="space-y-3">
                  <div className="text-xs font-semibold text-muted-foreground tracking-wider uppercase">Your Views</div>
                  <div className="space-y-1">
                    <div className="h-7 rounded hover:bg-muted flex items-center px-3 text-muted-foreground text-sm">Assigned to me</div>
                    <div className="h-7 rounded hover:bg-muted flex items-center px-3 text-muted-foreground text-sm">Created by me</div>
                    <div className="h-7 rounded hover:bg-muted flex items-center px-3 text-muted-foreground text-sm">Recent</div>
                  </div>
                </div>
              </div>
              {/* Main Content */}
              <div className="flex-1 p-6 md:p-8 flex flex-col overflow-hidden">
                <div className="flex items-center justify-between mb-8">
                  <div className="h-8 w-48 bg-muted rounded animate-pulse" />
                  <div className="flex gap-2">
                    <div className="h-8 w-8 rounded-full bg-muted animate-pulse" />
                    <div className="h-8 w-24 bg-primary/20 rounded animate-pulse" />
                  </div>
                </div>
                
                {/* Kanban / Cards Mock */}
                <div className="flex gap-4 h-full">
                  {[1, 2, 3].map((col) => (
                    <div key={col} className="flex-1 flex flex-col gap-4">
                      <div className="h-6 w-24 bg-muted rounded mb-2" />
                      {[1, 2, 3].map((card) => (
                        <div key={card} className={`p-4 border rounded-xl bg-card shadow-sm ${col === 1 && card === 1 ? 'ring-1 ring-primary' : ''}`}>
                          <div className="h-4 w-3/4 bg-muted rounded mb-4" />
                          <div className="h-3 w-1/2 bg-muted/60 rounded mb-6" />
                          <div className="flex items-center justify-between">
                            <div className="h-6 w-16 bg-muted/50 rounded-full" />
                            <div className="h-6 w-6 rounded-full bg-muted" />
                          </div>
                        </div>
                      ))}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
          
          {/* Decorative floating elements */}
          <motion.div 
            animate={{ y: [0, -10, 0] }} 
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute -right-6 top-32 p-4 bg-background border rounded-xl shadow-xl hidden lg:block"
          >
            <div className="flex items-center gap-3 mb-2">
              <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
                <div className="w-4 h-4 bg-primary rounded-full" />
              </div>
              <div>
                <div className="text-sm font-medium">System Deployed</div>
                <div className="text-xs text-muted-foreground">Just now</div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
