import { notFound } from "next/navigation";
import Image from "next/image";
import { tutors } from "@/lib/data";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Star, CheckCircle } from "lucide-react";
import { BookingCalendar } from "@/components/booking-calendar";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import type { Tutor } from "@/lib/types";

export function generateStaticParams() {
  return tutors.map((tutor) => ({
    id: tutor.id,
  }));
}

export default function TutorProfilePage({ params }: { params: { id: string } }) {
  const tutor = tutors.find((t) => t.id === params.id);
  if (!tutor) {
    notFound();
  }
  const tutorImage = PlaceHolderImages.find(
    (img) => img.id === tutor.profileImageId
  );

  return (
    <div className="py-12 md:py-16">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-8 lg:gap-12">
          <div className="md:col-span-2 space-y-8">
            <Card>
              <CardContent className="p-6 flex flex-col sm:flex-row gap-6 items-center sm:items-start">
                <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden flex-shrink-0">
                  {tutorImage && (
                    <Image
                      src={tutorImage.imageUrl}
                      alt={`Profile of ${tutor.name}`}
                      fill
                      className="object-cover"
                      data-ai-hint={tutorImage.imageHint}
                      sizes="160px"
                    />
                  )}
                </div>
                <div className="space-y-2 text-center sm:text-left flex-grow">
                  <h1 className="text-3xl font-bold font-headline">{tutor.name}</h1>
                  <p className="text-muted-foreground">{tutor.headline}</p>
                  <div className="flex items-center gap-1 justify-center sm:justify-start pt-1">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.floor(tutor.rating)
                            ? "text-primary fill-primary"
                            : "text-muted-foreground/30"
                        }`}
                      />
                    ))}
                    <span className="text-muted-foreground ml-2">
                      {tutor.rating.toFixed(1)} ({tutor.reviews.length} reviews)
                    </span>
                  </div>
                  <div className="flex flex-wrap gap-2 pt-2 justify-center sm:justify-start">
                    {tutor.subjects.map((subject) => (
                      <Badge key={subject} variant="secondary">
                        {subject}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline">About Me</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground whitespace-pre-line leading-relaxed">
                  {tutor.experience}
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Qualifications</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {tutor.qualifications.map((qual, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="h-5 w-5 text-green-500 mt-0.5 flex-shrink-0" />
                    <p className="text-muted-foreground">{qual}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="font-headline">Student Reviews</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {tutor.reviews.map((review) => (
                  <div key={review.id} className="flex gap-4">
                    <Avatar>
                      <AvatarFallback>
                        {review.studentName.charAt(0)}
                      </AvatarFallback>
                    </Avatar>
                    <div className="flex-1">
                      <div className="flex justify-between items-center">
                        <p className="font-semibold">{review.studentName}</p>
                        <span className="text-xs text-muted-foreground">
                          {review.date}
                        </span>
                      </div>
                      <div className="flex items-center gap-1 my-1">
                        {[...Array(5)].map((_, i) => (
                          <Star
                            key={i}
                            className={`h-4 w-4 ${
                              i < review.rating
                                ? "text-primary fill-primary"
                                : "text-muted-foreground/30"
                            }`}
                          />
                        ))}
                      </div>
                      <p className="text-sm text-muted-foreground">
                        {review.comment}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
          <div className="md:col-span-1">
            <div className="sticky top-24 space-y-6">
              <Card className="text-center overflow-hidden">
                <CardContent className="p-6 bg-secondary/50">
                  <p className="text-4xl font-bold text-secondary-foreground">
                    ${tutor.hourlyRate}
                    <span className="text-lg font-normal text-muted-foreground">/hr</span>
                  </p>
                </CardContent>
              </Card>
              <BookingCalendar availability={tutor.availability} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
