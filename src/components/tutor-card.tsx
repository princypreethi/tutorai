import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star } from "lucide-react";
import type { Tutor } from "@/lib/types";

interface TutorCardProps {
  tutor: Tutor;
  imageUrl?: string;
  imageHint?: string;
}

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-4 w-4 ${
            i < Math.floor(rating)
              ? "text-primary fill-primary"
              : "text-muted-foreground/30"
          }`}
        />
      ))}
      <span className="text-sm text-muted-foreground ml-1">
        {rating.toFixed(1)}
      </span>
    </div>
  );
}

export function TutorCard({ tutor, imageUrl, imageHint }: TutorCardProps) {
  return (
    <Link href={`/tutors/${tutor.id}`} className="group">
      <Card className="h-full flex flex-col hover:shadow-xl transition-shadow duration-300 transform hover:-translate-y-1">
        <CardHeader className="p-0">
          <div className="relative h-48 w-full">
            {imageUrl && (
              <Image
                src={imageUrl}
                alt={`Profile of ${tutor.name}`}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className="object-cover rounded-t-lg"
                data-ai-hint={imageHint}
              />
            )}
          </div>
        </CardHeader>
        <CardContent className="p-4 flex-grow">
          <CardTitle className="text-lg mb-2 font-headline group-hover:text-primary transition-colors">
            {tutor.name}
          </CardTitle>
          <p className="text-sm text-muted-foreground mb-3 h-10">
            {tutor.headline}
          </p>
          <div className="flex flex-wrap gap-1">
            {tutor.subjects.slice(0, 2).map((subject) => (
              <Badge key={subject} variant="outline">
                {subject}
              </Badge>
            ))}
            {tutor.subjects.length > 2 && (
              <Badge variant="outline">+{tutor.subjects.length - 2}</Badge>
            )}
          </div>
        </CardContent>
        <CardFooter className="p-4 flex justify-between items-center border-t">
          <StarRating rating={tutor.rating} />
          <p className="text-lg font-bold">
            ${tutor.hourlyRate}
            <span className="text-sm font-normal text-muted-foreground">/hr</span>
          </p>
        </CardFooter>
      </Card>
    </Link>
  );
}
