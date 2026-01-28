import type { Tutor } from './types';

export const tutors: Tutor[] = [
  {
    id: '1',
    name: 'Jane Doe',
    headline: 'Expert in Mathematics & Physics, making learning fun and effective.',
    subjects: ['Mathematics', 'Physics', 'Calculus'],
    experience:
      "With over 8 years of tutoring experience, I specialize in helping high school and college students excel in STEM subjects. My teaching philosophy is centered around building a strong conceptual understanding and developing problem-solving skills.\n\nI create a supportive and engaging learning environment where students feel comfortable asking questions and exploring complex topics. I use a variety of teaching methods, including visual aids and real-world examples, to cater to different learning styles.",
    qualifications: [
      'M.S. in Applied Mathematics, Stanford University',
      'B.S. in Physics, UC Berkeley',
      'Certified Tutor, National Tutoring Association',
    ],
    hourlyRate: 75,
    rating: 4.9,
    profileImageId: 'tutor-1',
    availability: {
      Monday: ['16:00', '17:00', '18:00'],
      Wednesday: ['16:00', '17:00', '18:00', '19:00'],
      Friday: ['15:00', '16:00'],
    },
    reviews: [
      {
        id: 'r1',
        studentName: 'Alex',
        rating: 5,
        comment:
          'Jane is an amazing tutor! She helped me understand calculus in a way I never thought possible. Highly recommend!',
        date: '2024-05-15',
      },
      {
        id: 'r2',
        studentName: 'Maria',
        rating: 5,
        comment: 'My physics grades have improved so much since I started working with Jane. She is patient and explains things clearly.',
        date: '2024-04-22',
      },
    ],
  },
  {
    id: '2',
    name: 'John Smith',
    headline: 'Passionate Chemistry and Biology tutor with a knack for simplifying complex topics.',
    subjects: ['Chemistry', 'Biology'],
    experience:
      "As a former research scientist, I bring a deep passion for the life sciences to my tutoring sessions. I've been helping students for 5 years, focusing on building confidence and a genuine interest in the subject matter.\n\nMy approach is very hands-on, and I often use interactive simulations and lab examples to illustrate key concepts. I enjoy seeing my students have those 'aha!' moments.",
    qualifications: [
      'Ph.D. in Organic Chemistry, MIT',
      'Postdoctoral Research Fellow, Harvard University',
    ],
    hourlyRate: 85,
    rating: 4.8,
    profileImageId: 'tutor-2',
    availability: {
      Tuesday: ['17:00', '18:00', '19:00'],
      Thursday: ['17:00', '18:00', '19:00'],
    },
    reviews: [
      {
        id: 'r3',
        studentName: 'Kevin',
        rating: 5,
        comment:
          "John's passion for chemistry is contagious. He makes difficult topics easy to grasp. My grades have gone from a C to an A.",
        date: '2024-05-10',
      },
       {
        id: 'r4',
        studentName: 'Samantha',
        rating: 4,
        comment: 'Great tutor, very knowledgeable. Sometimes moves a bit fast, but is always willing to go back and explain again.',
        date: '2024-05-01',
      },
    ],
  },
  {
    id: '3',
    name: 'Emily White',
    headline: 'Dedicated Literature and History guide for essay writing and critical analysis.',
    subjects: ['Literature', 'History', 'Writing'],
    experience:
      "I believe that understanding the humanities is key to understanding the world. With a Master's in English Literature and 6 years of experience, I help students develop their critical thinking and writing skills.\n\nWe'll work together on everything from analyzing classic texts to structuring and polishing your essays. My goal is to help you find your voice and articulate your ideas with clarity and confidence.",
    qualifications: [
      "M.A. in English Literature, Columbia University",
      "B.A. in History, Yale University",
    ],
    hourlyRate: 60,
    rating: 5.0,
    profileImageId: 'tutor-3',
    availability: {
      Monday: ['15:00', '16:00'],
      Tuesday: ['15:00', '16:00', '17:00'],
      Friday: ['14:00', '15:00'],
    },
    reviews: [
      {
        id: 'r5',
        studentName: 'David',
        rating: 5,
        comment:
          'Emily is a lifesaver! My essay writing has improved dramatically. She gives amazing feedback.',
        date: '2024-05-20',
      },
    ],
  },
  {
    id: '4',
    name: 'Michael Brown',
    headline: 'Software Engineer turning code-phobia into code-confidence.',
    subjects: ['Computer Science', 'Python', 'JavaScript'],
    experience:
      "As a professional software engineer, I love sharing my knowledge of programming. I've been mentoring junior developers and tutoring students for 4 years. My focus is on practical, project-based learning.\n\nWhether you're just starting out or tackling advanced algorithms, I can help you build a solid foundation and create projects you're proud of.",
    qualifications: [
      "B.S. in Computer Science, Carnegie Mellon University",
      "Senior Software Engineer at a FAANG company",
    ],
    hourlyRate: 90,
    rating: 4.9,
    profileImageId: 'tutor-4',
    availability: {
      Tuesday: ['19:00', '20:00'],
      Thursday: ['19:00', '20:00'],
      Saturday: ['10:00', '11:00', '12:00'],
    },
    reviews: [
      {
        id: 'r6',
        studentName: 'Jessica',
        rating: 5,
        comment:
          'Michael makes coding fun! I went from being totally lost to building my own web app. He is the best!',
        date: '2024-05-18',
      },
    ],
  },
  {
    id: '5',
    name: 'Sarah Green',
    headline: 'Patient and encouraging tutor for young learners in Math and English.',
    subjects: ['Mathematics', 'Literature', 'Elementary Education'],
    experience:
      "I have a passion for working with elementary and middle school students. With a degree in Education and 10 years of classroom experience, I know how to make learning engaging for younger minds. I focus on building core skills and confidence.",
    qualifications: [
      "M.Ed. in Elementary Education, University of Washington",
      "Certified K-8 Teacher",
    ],
    hourlyRate: 50,
    rating: 4.9,
    profileImageId: 'tutor-5',
    availability: {
      Monday: ['15:00', '16:00', '17:00'],
      Wednesday: ['15:00', '16:00', '17:00'],
    },
    reviews: [
       {
        id: 'r7',
        studentName: 'Parent of Leo',
        rating: 5,
        comment:
          "Sarah is wonderful with my son. He's much more confident in math now and actually enjoys it!",
        date: '2024-05-12',
      },
    ],
  },
   {
    id: '6',
    name: 'David Black',
    headline: 'Physics PhD candidate making advanced physics accessible.',
    subjects: ['Physics', 'Astrophysics', 'Quantum Mechanics'],
    experience:
      "I'm currently a PhD candidate and I love teaching the subjects I'm passionate about. I help university students tackle challenging physics courses. My approach is to connect complex theories to intuition and first principles.",
    qualifications: [
      "PhD Candidate in Astrophysics, Caltech",
      "M.S. in Physics, Caltech",
    ],
    hourlyRate: 80,
    rating: 4.7,
    profileImageId: 'tutor-6',
    availability: {
      Sunday: ['13:00', '14:00', '15:00'],
      Wednesday: ['19:00', '20:00'],
    },
    reviews: [
       {
        id: 'r8',
        studentName: 'Chris',
        rating: 5,
        comment:
          "David helped me survive my quantum mechanics class. He can explain anything, no matter how abstract.",
        date: '2024-05-05',
      },
    ],
  },
];
