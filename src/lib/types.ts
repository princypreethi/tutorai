export interface Review {
  id: string;
  studentName: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Tutor {
  id: string;
  name: string;
  headline: string;
  subjects: string[];
  experience: string;
  qualifications: string[];
  hourlyRate: number;
  rating: number;
  reviews: Review[];
  profileImageId: string;
  availability: {
    [day: string]: string[];
  };
}
