export const courses = [
  ["2 Years", "Classes 9 & 10", "Board studies and defence foundation, with daily practice.", "classes-9-10", false],
  ["1 Year", "Class 10", "One focused year to strengthen your boards and exam readiness.", "class-10", false],
  ["3 Years", "Classes 9–11", "Three years from foundation to senior secondary, with steady prep.", "classes-9-11", true],
  ["4 Years", "Classes 9–12", "The full journey from Class 9 to 12, from boards to defence entrance.", "classes-9-12", true],
] as const;

export const classes = ["Class 8", "Class 8 completed", "Class 9", "Class 10", "Other class"];

export const courseOptionsByTitle = {
  "Classes 9 & 10": "Classes 9 & 10 · 2 years",
  "Class 10": "Class 10 · 1 year",
  "Classes 9–11": "Classes 9–11 · 3 years",
  "Classes 9–12": "Classes 9–12 · 4 years",
} satisfies Record<(typeof courses)[number][1], string>;

export const courseOptions = [...Object.values(courseOptionsByTitle), "Not sure — need guidance"];

export const why = [
  ["Expert Faculty", "Learn from experienced educators who make complex concepts easy to understand.", "expert-faculty"],
  ["Hostel Facility", "Well-maintained hostel rooms with essential facilities for a comfortable stay.", "hostel-facility"],
  ["Doubt Clearing Sessions", "Get your doubts resolved with dedicated sessions and clear explanations", "doubt-clearing"],
  ["Regular Practice & Assessments", "Track your progress with daily practice tests and exam-style mock assessments.", "regular-practice"],
  ["Fitness & Medical Training", "Build physical fitness, improve stamina, and confidently clear medical fitness tests.", "fitness-medical"],
  ["Unit & Mock Tests", "Practice with regular tests and mock exams to track progress & improve exam readiness.", "unit-mock-tests"],
] as const;

export const routine = [
  ["Fitness & breakfast", "Morning PT followed by a healthy breakfast.", "6:00 – 8:00 AM", "fitness-breakfast"],
  ["School studies", "Regular school hours with focused learning.", "8:00 – 11:45 AM", "school-studies"],
  ["Lunch & foundation class", "Lunch, then foundation classes.", "11:45 AM – 3:30 PM", "lunch-foundation"],
  ["Sports & recreation", "Games, sports and free time to unwind.", "4:00 – 5:30 PM", "sports-b"],
  ["Revision & dinner", "Revise the day’s lessons, then dinner.", "6:00 – 8:30 PM", "revision-dinner"],
  ["Bedtime", "Lights out for a good night’s rest.", "9:30 PM", "bedtime"],
] as const;

export const results = [
  ["Shreya Mann", "149", "shreya-mann"],
  ["Sameer Singh", "149", "sameer-singh"],
  ["Akhleshwar Maurya", "149", "akhleshwar-maurya"],
  ["Abhay Pratap Singh", "155", "abhay-pratap-singh"],
] as const;

export const reviews = [
  ["Parents share their experience", "why-expert-faculty"],
  ["Living at MKC", "video-living-at-mkc"],
  ["My experience at MKC", "video-my-experience"],
] as const;

export const contacts = [
  ["mail", "support@majorkalshiclasses.com", "mailto:support@majorkalshiclasses.com"],
  ["location", "105/244, Shapath Building, Tagore Town, Prayagraj, Uttar Pradesh - 211002", null],
  ["phone", "+91 9696330033", "tel:+919696330033"],
  ["whatsapp", "+91 9696220022", "https://wa.me/919696220022"],
] as const;

export const formAnchor = "#enquiry";

export const links = {
  website: "https://www.majorkalshiclasses.com/",
  campus: formAnchor,
  hostel: "https://www.majorkalshiclasses.com/blog/major-kalshi-classes-best-defence-hostel-amenities",
  results: "#",
  reviews: "#",
  socials: {
    Facebook: "https://www.facebook.com/majorkalshiclasses",
    X: "https://x.com/MajKalshiClases",
    YouTube: "https://www.youtube.com/c/MajorKalshiclassesPvtLtd",
    Instagram: "https://www.instagram.com/major_kalshi_classes/",
    LinkedIn: "https://www.linkedin.com/company/major-kalshi-classes-pvt-ltd/",
  },
};

export const nav = [
  ["Courses", "courses"], ["Student life", "routine"],
  ["Results", "results"], ["Testimonials", "testimonials"],
] as const;

export const stats = [
  ["1 Lakh+", "Students Trained"], ["15,000+", "Reported Selections"],
  ["300+", "Faculty and mentors"], ["18+ years", "Of defence coaching"],
] as const;

export const amenities = [
  ["hotel", "Separate boys' & girls' hostels", 24, 24],
  ["book", "Dedicated study space", 16, 14],
  ["fork-knife", "Four meal times daily", 24, 24],
  ["water", "24-hour drinking water", 20, 20],
] as const;

export const courseImageSizes = "(max-width: 767px) calc(100vw - 48px), (max-width: 1099px) 50vw, 282px";
export const cardImageSizes = "(max-width: 767px) calc(100vw - 48px), (max-width: 1099px) 50vw, 384px";
export const resultImageSizes = "(max-width: 767px) min(330px, calc(100vw - 48px)), (max-width: 1099px) 50vw, 282px";
export const routineImageSizes = "(max-width: 767px) 210px, 200px";
