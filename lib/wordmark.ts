const subjectMark: Record<string, string> = {
  bangla: "বাংলা.",
  english: "English.",
  math: "গণিত.",
  physics: "পদার্থ.",
  chemistry: "রসায়ন.",
  biology: "জীববিজ্ঞান.",
  "ssc-bangla": "বাংলা.",
  "ssc-english": "English.",
  "ssc-math": "গণিত.",
  "ssc-physics": "পদার্থ.",
  "ssc-chemistry": "রসায়ন.",
  "ssc-biology": "জীববিজ্ঞান.",
};

const paperSubject: Record<string, string> = {
  "bangla-prothom": "bangla",
  "bangla-ditiyo": "bangla",
  "english-prothom": "english",
  "english-ditiyo": "english",
  "math-prothom": "math",
  "math-ditiyo": "math",
  "chemistry-prothom": "chemistry",
  "chemistry-ditiyo": "chemistry",
  "biology-prothom": "biology",
  "biology-ditiyo": "biology",
  prothom: "physics",
  ditiyo: "physics",
  "ssc-bangla-prothom": "ssc-bangla",
  "ssc-bangla-ditiyo": "ssc-bangla",
  "ssc-english-prothom": "ssc-english",
  "ssc-english-ditiyo": "ssc-english",
  "ssc-math-general": "ssc-math",
  "ssc-higher-math": "ssc-math",
  "ssc-physics": "ssc-physics",
  "ssc-chemistry": "ssc-chemistry",
  "ssc-biology": "ssc-biology",
};

const subjectPath = /^\/subject\/([^/]+)/;
const paperPath = /^\/paper\/([^/]+)/;

export function wordmarkForPath(pathname: string): string {
  const path = pathname.length > 1 ? pathname.replace(/\/$/, "") : pathname;
  if (path === "/") return "পড়া.";

  const subject = path.match(subjectPath)?.[1];
  if (subject && subjectMark[subject]) return subjectMark[subject];

  const paper = path.match(paperPath)?.[1];
  const fromPaper = paper ? paperSubject[paper] : undefined;
  if (fromPaper && subjectMark[fromPaper]) return subjectMark[fromPaper];

  if (path === "/problem" || path.startsWith("/problem/")) return "পদার্থ.";
  if (
    path.startsWith("/topic/bio2-") ||
    path.startsWith("/topic/bio1-") ||
    path.startsWith("/topic/bio-")
  ) {
    return "জীববিজ্ঞান.";
  }

  return "পড়া.";
}
