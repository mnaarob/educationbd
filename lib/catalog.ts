export type SubjectCard = {
  slug: string;
  title_bn: string;
  summary_bn: string;
  sort_order: number;
  ready: boolean;
};

export function isEnglishSlug(slug: string) {
  return slug === "english" || slug.startsWith("english-") || slug === "ssc-english" || slug.startsWith("ssc-english-");
}

export const hscSubjects: SubjectCard[] = [
  { slug: "bangla", title_bn: "বাংলা", summary_bn: "গদ্য, পদ্য ও ব্যাকরণের প্রশ্নোত্তর।", sort_order: 1, ready: true },
  { slug: "english", title_bn: "ইংরেজি", summary_bn: "পাঠ ও ব্যাকরণের সমাধান।", sort_order: 2, ready: true },
  { slug: "math", title_bn: "গণিত", summary_bn: "অধ্যায় ধরে গাণিতিক সমস্যা।", sort_order: 3, ready: true },
  { slug: "physics", title_bn: "পদার্থবিজ্ঞান", summary_bn: "প্রথম ও দ্বিতীয় পত্রের গাণিতিক সমস্যা।", sort_order: 4, ready: true },
  { slug: "chemistry", title_bn: "রসায়ন", summary_bn: "প্রথম ও দ্বিতীয় পত্রের হিসাব ও বিক্রিয়া।", sort_order: 5, ready: true },
  { slug: "biology", title_bn: "জীববিজ্ঞান", summary_bn: "উদ্ভিদবিজ্ঞান ও প্রাণিবিজ্ঞানের প্রশ্ন।", sort_order: 6, ready: true },
];

export const sscSubjects: SubjectCard[] = [
  { slug: "ssc-bangla", title_bn: "বাংলা", summary_bn: "সাহিত্য, ব্যাকরণ ও নির্মিতি।", sort_order: 1, ready: true },
  { slug: "ssc-english", title_bn: "ইংরেজি", summary_bn: "English For Today, then grammar and composition.", sort_order: 2, ready: true },
  { slug: "ssc-math", title_bn: "গণিত", summary_bn: "গণিত ও উচ্চতর গণিত, বইয়ের অধ্যায় ধরে।", sort_order: 3, ready: true },
  { slug: "ssc-physics", title_bn: "পদার্থবিজ্ঞান", summary_bn: "নবম ও দশম শ্রেণির পদার্থবিজ্ঞান।", sort_order: 4, ready: true },
  { slug: "ssc-chemistry", title_bn: "রসায়ন", summary_bn: "নবম ও দশম শ্রেণির রসায়ন।", sort_order: 5, ready: true },
  { slug: "ssc-biology", title_bn: "জীববিজ্ঞান", summary_bn: "নবম ও দশম শ্রেণির জীববিজ্ঞান।", sort_order: 6, ready: true },
];
