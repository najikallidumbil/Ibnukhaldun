import { biographySections } from '../content/biography/biographyData';
import { booksData } from '../content/books/booksData';
import { educationTopics } from '../content/education/educationData';
import { glossaryTerms } from '../content/learn/learnData';
import { pdfStudyManifest } from '../content/materials/pdfStudyManifest';
import { muqaddimahChapters } from '../content/muqaddimahData';
import { researchPapers } from '../content/research/researchData';
import { driveResources } from '../content/resourcesManifest';
import { sciencesData } from '../content/theories/sciencesData';
import { theoriesData } from '../content/theories/theoriesData';
import { timelineEvents } from '../content/timeline/timelineData';
import { videosData } from '../content/videos/videosData';
import { Language } from '../types/content';

export type SearchCategory =
  | 'All'
  | 'Articles'
  | 'Books'
  | 'Videos'
  | 'Research'
  | 'Timeline'
  | 'Theories'
  | 'Glossary'
  | 'Materials';

export interface SearchResultItem {
  id: string;
  category: Exclude<SearchCategory, 'All'>;
  title: string;
  snippet: string;
  route: string;
  searchBlob: string;
}

export function buildSearchIndex(lang: Language): SearchResultItem[] {
  const items: SearchResultItem[] = [];

  biographySections.forEach((b) => {
    items.push({
      id: `bio-${b.id}`,
      category: 'Articles',
      title: b.title[lang],
      snippet: b.summary[lang],
      route: `/biography#${b.id}`,
      searchBlob: `${b.title.ml} ${b.title.en} ${b.title.ar} ${b.summary.ml} ${b.summary.en} ${b.summary.ar} ${b.period}`.toLowerCase(),
    });
  });

  educationTopics.forEach((e) => {
    items.push({
      id: `edu-${e.id}`,
      category: 'Articles',
      title: e.title[lang],
      snippet: e.subtitle[lang],
      route: '/education',
      searchBlob: `${e.title.ml} ${e.title.en} ${e.title.ar} ${e.subtitle.ml} ${e.subtitle.en} ${e.subtitle.ar}`.toLowerCase(),
    });
  });

  theoriesData.forEach((th) => {
    items.push({
      id: `th-${th.slug}`,
      category: 'Theories',
      title: th.title[lang],
      snippet: th.beginnerSummary[lang],
      route: `/theories/${th.slug}`,
      searchBlob: `${th.title.ml} ${th.title.en} ${th.title.ar} ${th.subtitle.ml} ${th.subtitle.en} ${th.subtitle.ar} ${th.beginnerSummary.ml} ${th.beginnerSummary.en} ${th.beginnerSummary.ar}`.toLowerCase(),
    });
  });

  muqaddimahChapters.forEach((ch) => {
    items.push({
      id: `muq-${ch.id}`,
      category: 'Articles',
      title: ch.title[lang],
      snippet: ch.introduction[lang],
      route: '/muqaddimah',
      searchBlob: `${ch.arabicTitle} ${ch.title.ml} ${ch.title.en} ${ch.title.ar} ${ch.introduction.ml} ${ch.introduction.en} ${ch.introduction.ar}`.toLowerCase(),
    });
  });

  sciencesData.forEach((sc) => {
    items.push({
      id: `sci-${sc.id}`,
      category: 'Theories',
      title: sc.title[lang],
      snippet: sc.summary[lang],
      route: '/theories',
      searchBlob: `${sc.arabicTitle} ${sc.title.ml} ${sc.title.en} ${sc.title.ar} ${sc.summary.ml} ${sc.summary.en} ${sc.summary.ar}`.toLowerCase(),
    });
  });

  driveResources.forEach((dr) => {
    items.push({
      id: `dr-${dr.id}`,
      category: dr.category === 'research_papers' ? 'Research' : 'Books',
      title: lang === 'ml' ? dr.malayalamTitle : dr.title,
      snippet: dr.description[lang],
      route: '/library',
      searchBlob: `${dr.title} ${dr.malayalamTitle} ${dr.arabicTitle || ''} ${dr.author} ${dr.language} ${dr.description.ml} ${dr.description.en} ${dr.description.ar}`.toLowerCase(),
    });
  });

  booksData.forEach((bk) => {
    items.push({
      id: `bk-${bk.id}`,
      category: 'Books',
      title: `${bk.title[lang]} (${bk.arabicTitle})`,
      snippet: bk.description[lang],
      route: '/library',
      searchBlob: `${bk.arabicTitle} ${bk.title.ml} ${bk.title.en} ${bk.title.ar} ${bk.author.en} ${bk.description.ml} ${bk.description.en} ${bk.description.ar}`.toLowerCase(),
    });
  });

  videosData.forEach((v) => {
    items.push({
      id: `vid-${v.id}`,
      category: 'Videos',
      title: v.title[lang],
      snippet: `${v.channel} • ${v.description[lang]}`,
      route: '/videos',
      searchBlob: `${v.title.ml} ${v.title.en} ${v.title.ar} ${v.channel} ${v.category}`.toLowerCase(),
    });
  });

  researchPapers.forEach((rp) => {
    items.push({
      id: `rp-${rp.id}`,
      category: 'Research',
      title: rp.title,
      snippet: `${rp.authors} (${rp.year}) — ${rp.abstract[lang]}`,
      route: '/research',
      searchBlob: `${rp.title} ${rp.authors} ${rp.topic} ${rp.abstract.ml} ${rp.abstract.en} ${rp.abstract.ar}`.toLowerCase(),
    });
  });

  timelineEvents.forEach((tl) => {
    items.push({
      id: `tl-${tl.id}`,
      category: 'Timeline',
      title: `${tl.year}: ${tl.title[lang]}`,
      snippet: tl.summary[lang],
      route: '/timeline',
      searchBlob: `${tl.year} ${tl.title.ml} ${tl.title.en} ${tl.title.ar} ${tl.location.en} ${tl.summary.ml} ${tl.summary.en} ${tl.summary.ar}`.toLowerCase(),
    });
  });

  glossaryTerms.forEach((g) => {
    items.push({
      id: `gl-${g.id}`,
      category: 'Glossary',
      title: `${g.term} (${g.arabic}) — ${g.title[lang]}`,
      snippet: g.definition[lang],
      route: '/learn',
      searchBlob: `${g.term} ${g.arabic} ${g.title.ml} ${g.title.en} ${g.title.ar} ${g.definition.ml} ${g.definition.en} ${g.definition.ar}`.toLowerCase(),
    });
  });

  pdfStudyManifest.forEach((m) => {
    items.push({
      id: `mat-${m.id}`,
      category: 'Materials',
      title: m.title[lang],
      snippet: m.description[lang],
      route: '/materials',
      searchBlob: `${m.primaryCategory} ${m.categories.join(' ')} ${m.title.ml} ${m.title.en} ${m.title.ar} ${m.description.ml} ${m.description.en} ${m.description.ar}`.toLowerCase(),
    });
  });

  return items;
}
