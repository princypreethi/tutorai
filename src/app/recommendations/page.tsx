import { RecommendationForm } from "@/components/recommendation-form";
import { BrainCircuit } from "lucide-react";

export default function RecommendationsPage() {
  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <div className="inline-block rounded-lg bg-background p-3 shadow-sm">
              <BrainCircuit className="h-8 w-8 text-primary" />
            </div>
            <h1 className="text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-secondary-foreground font-headline">
              Smart Tutor Recommendations
            </h1>
            <p className="text-lg text-secondary-foreground/80 md:text-xl">
              Let our AI find the perfect tutor for you based on your unique
              needs and preferences.
            </p>
          </div>
        </div>
      </section>
      <section className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <RecommendationForm />
        </div>
      </section>
    </>
  );
}
