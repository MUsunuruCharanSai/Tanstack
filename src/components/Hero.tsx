import { Button } from "@/components/ui/button"
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react"

export default function Hero() {
    return (
        <section className="relative overflow-hidden bg-background pt-24 pb-32 md:pt-32 md:pb-48">
            {/* Background decoration */}
            <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 blur-3xl opacity-20">
                <div className="aspect-square w-[600px] rounded-full bg-gradient-to-br from-primary to-purple-600" />
            </div>
            <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 blur-3xl opacity-10">
                <div className="aspect-square w-[500px] rounded-full bg-primary" />
            </div>

            <div className="container relative z-10 mx-auto px-4 text-center">
                <div className="mb-8 flex justify-center">
                    <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm font-medium text-primary shadow-sm backdrop-blur-sm">
                        <Sparkles className="mr-2 h-4 w-4" />
                        <span>Now with GPT-4o integration</span>
                    </div>
                </div>

                <h1 className="mx-auto mb-6 max-w-4xl text-5xl font-extrabold tracking-tight md:text-7xl">
                    Empower Your Sales Team with <span className="bg-gradient-to-r from-primary to-purple-500 bg-clip-text text-transparent">AI-Driven Roleplay</span>
                </h1>

                <p className="mx-auto mb-10 max-w-2xl text-xl text-muted-foreground">
                    Unlock high-performance sales with personalized AI scenarios that replicate real-world objections, closing techniques, and customer psychology.
                </p>

                <div className="flex flex-col items-center justify-center space-y-4 sm:flex-row sm:space-x-4 sm:space-y-0">
                    <Button size="lg" className="h-14 px-8 text-lg font-semibold group transition-all duration-300 hover:shadow-[0_0_20px_rgba(var(--primary),0.3)]">
                        Start Free Trial
                        <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                    </Button>
                    <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-semibold group">
                        <PlayCircle className="mr-2 h-5 w-5" />
                        Watch Demo
                    </Button>
                </div>

                {/* Hero Image / Mockup Placeholder */}
                <div className="mt-16 sm:mt-24">
                    <div className="relative mx-auto max-w-5xl rounded-2xl border border-border bg-card p-2 shadow-2xl backdrop-blur-sm">
                        <div className="overflow-hidden rounded-xl bg-muted/50 border border-border/50">
                            <img
                                src="/dashboard.png"
                                alt="SalesHero AI Dashboard"
                                className="w-full h-auto aspect-[16/9] object-cover"
                            />
                        </div>

                        {/* Decorative elements for the "app" */}
                        <div className="absolute -left-4 -bottom-4 hidden sm:block">
                            <div className="rounded-lg border border-border bg-card p-4 shadow-lg backdrop-blur-md">
                                <div className="flex items-center space-x-3">
                                    <div className="h-10 w-10 rounded-full bg-green-500/20 flex items-center justify-center">
                                        <div className="h-4 w-4 rounded-full bg-green-500" />
                                    </div>
                                    <div>
                                        <p className="text-xs font-bold">Objection Handled</p>
                                        <p className="text-[10px] text-muted-foreground">Score: 98%</p>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}
