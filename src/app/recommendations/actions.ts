"use server";

import {
  recommendBestTutor,
  type RecommendBestTutorInput,
} from "@/ai/flows/recommend-best-tutor";
import { tutors } from "@/lib/data";

export async function getRecommendation(
  input: Omit<RecommendBestTutorInput, "tutorDetails">
) {
  // Serialize tutor details to pass to the GenAI flow
  const tutorDetails = tutors
    .map(
      (tutor) =>
        `Tutor: ${tutor.name}, Subjects: ${tutor.subjects.join(
          ", "
        )}, Rating: ${tutor.rating}/5, Rate: $${
          tutor.hourlyRate
        }/hr, Availability: ${Object.keys(tutor.availability).join(", ")}`
    )
    .join("\n");

  const result = await recommendBestTutor({
    ...input,
    tutorDetails,
  });

  return result;
}
