export type Language = 'ml' | 'en' | 'ar';

export interface LocalizedText {
  ml: string;
  en: string;
  ar: string;
}

export interface ReferenceItem {
  citation: string;
  author?: string;
  title?: string;
  publisher?: string;
  year?: string;
  volume?: string;
  chapter?: string;
  page?: string;
  edition?: string;
  doi?: string;
  url?: string;
  pdfUrl?: string;
  sourceType?: 'Primary Source' | 'Encyclopedia' | 'Journal Article' | 'Academic Book' | 'University Module' | 'Manuscript';
  access?: 'open' | 'paywalled';
}

export interface BiographySection {
  id: string;
  period: string;
  title: LocalizedText;
  summary: LocalizedText;
  content: LocalizedText[];
  keyTakeaway?: LocalizedText;
  disputedNote?: LocalizedText;
  references: ReferenceItem[];
}

export interface EducationTopic {
  id: string;
  category: 'religious' | 'rational' | 'teachers' | 'environment';
  title: LocalizedText;
  subtitle: LocalizedText;
  description: LocalizedText[];
  keyFigures?: LocalizedText;
  references: ReferenceItem[];
}

export interface TravelLocation {
  id: string;
  name: LocalizedText;
  region: LocalizedText;
  coords: [number, number];
  period: string;
  order: number;
  routeType: 'confirmed' | 'approximate';
  purpose: LocalizedText;
  events: LocalizedText[];
  context: LocalizedText;
}

export interface TimelineEvent {
  id: string;
  year: string;
  sortYear: number;
  category: 'personal' | 'political' | 'academic' | 'historical';
  location: LocalizedText;
  title: LocalizedText;
  summary: LocalizedText;
  details: LocalizedText;
  source: string;
  image?: string;
}

export interface BookItem {
  id: string;
  category: 'primary' | 'translation' | 'about';
  arabicTitle: string;
  title: LocalizedText;
  author: LocalizedText;
  language: LocalizedText;
  year: string;
  description: LocalizedText;
  significance: LocalizedText;
  toc?: LocalizedText[];
  readOnlineUrl?: string;
  downloadPdfUrl?: string;
  sourceName: string;
  sourceUrl: string;
  coverColor: string;
}

export interface TheorySectionData {
  slug: string;
  icon: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  beginnerSummary: LocalizedText;
  detailedExplanation: LocalizedText[];
  historicalContext: LocalizedText;
  practicalExamples: LocalizedText[];
  quotations: {
    arabic: string;
    translation: LocalizedText;
    reference: string;
  }[];
  modernRelevance: LocalizedText;
  keyConcepts: {
    term: string;
    arabic: string;
    title: LocalizedText;
    description: LocalizedText;
  }[];
  sources: ReferenceItem[];
}

export interface VideoItem {
  id: string;
  youtubeId?: string;
  url: string;
  title: LocalizedText;
  channel: string;
  language: 'ml' | 'en' | 'ar';
  category: string;
  duration?: string;
  description: LocalizedText;
  embedAllowed: boolean;
}

export interface ResearchPaper {
  id: string;
  title: string;
  authors: string;
  year: string;
  publication: string;
  topic: string;
  access: 'open' | 'restricted';
  doi?: string;
  url: string;
  abstract: LocalizedText;
}

export interface StudyMaterial {
  id: string;
  topic: string;
  title: LocalizedText;
  description: LocalizedText;
  format: 'PDF' | 'PPTX';
  fileUrl?: string;
  status: 'available' | 'pending';
  pagesOrSlides?: string;
}

export interface ContemporaryThinker {
  id: string;
  name: string;
  era: string;
  field: LocalizedText;
  similarities: LocalizedText;
  differences: LocalizedText;
  intellectualInfluence: LocalizedText;
}

export interface Flashcard {
  id: string;
  front: LocalizedText;
  arabicTerm?: string;
  back: LocalizedText;
}

export interface QuizQuestion {
  id: string;
  question: LocalizedText;
  options: LocalizedText[];
  correctIndex: number;
  explanation: LocalizedText;
}

export interface FaqItem {
  id: string;
  question: LocalizedText;
  answer: LocalizedText;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  arabic: string;
  transliteration: string;
  title: LocalizedText;
  definition: LocalizedText;
}

export interface GalleryItem {
  id: string;
  category: 'manuscript' | 'illustration' | 'city' | 'statue';
  title: LocalizedText;
  caption: LocalizedText;
  imageUrl: string;
  isReconstruction: boolean;
  attribution: string;
  sourceUrl?: string;
}
