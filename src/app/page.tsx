import { TutorFilters } from "@/components/tutor-filters";
import { TutorCard } from "@/components/tutor-card";
import { tutors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Home() {
  return (
    <>
      <section className="w-full py-12 md:py-24 lg:py-32 bg-secondary">
        <div className="container px-4 md:px-6 text-center">
          <div className="max-w-3xl mx-auto space-y-4">
            <h1 className="font-headline text-4xl font-bold tracking-tighter sm:text-5xl md:text-6xl text-secondary-foreground">
              Find Your Perfect Tutor
            </h1>
            <p className="text-lg text-secondary-foreground/80 md:text-xl">
              EduLink connects you with expert tutors for personalized learning.
            </p>
            <div className="flex justify-center">
              <Button asChild size="lg">
                <Link href="#tutors">
                  Get Started <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <section id="tutors" className="w-full py-12 md:py-24 lg:py-32">
        <div className="container px-4 md:px-6">
          <div className="grid gap-12 lg:grid-cols-4">
            <div className="lg:col-span-1">
              <TutorFilters />
            </div>
            <div className="lg:col-span-3">
              <h2 className="font-headline text-3xl font-bold tracking-tighter mb-8">
                Our Tutors
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {tutors.map((tutor) => {
                  const tutorImage = PlaceHolderImages.find(
                    (img) => img.id === tutor.profileImageId
                  );
                  return (
                    <TutorCard
                      key={tutor.id}
                      tutor={tutor}
                      imageUrl={tutorImage?.imageUrl}
                      imageHint={tutorImage?.imageHint}
                    />
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
