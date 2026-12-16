import { devotion } from "./datasets/devotion";
import { directory } from "./datasets/directory";
import { discourses } from "./datasets/discourses";
import { library } from "./datasets/library";
import { pagesIndex } from "./datasets/pages-index";
import { samadhan } from "./datasets/samadhan";

/*
 * The search index. It is about 700 KB of text, so it lives in its own module and the search box
 * loads it with import() the first time someone searches. Nothing that runs on first load may
 * import this file.
 */
export interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category:
    | "Discourse"
    | "Samadhan"
    | "Devotion"
    | "Scripture"
    | "Directory"
    | "Archive Page";
  href: string;
  external: boolean;
}

let cachedIndex: SearchItem[] | null = null;

/**
 * Unified search index across every extracted discourse, Q&A, stotra, bhajan,
 * aarti, scripture PDF, essay, directory entry, and source page.
 */
export function getGlobalSearchIndex(): SearchItem[] {
  if (cachedIndex) return cachedIndex;

  const items: SearchItem[] = [];

  for (const p of discourses.featuredPlaylists) {
    items.push({
      id: `pl-${p.id}`,
      title: p.title,
      subtitle: p.subtitle,
      category: "Discourse",
      href: p.url,
      external: true,
    });
  }

  for (const s of discourses.pravachanSeries) {
    items.push({
      id: `pv-${s.id}`,
      title: s.title,
      subtitle: `${s.author} ${s.description}`.trim(),
      category: "Discourse",
      href: s.url,
      external: !s.internal,
    });
  }

  for (const ep of discourses.brihadDravyaEpisodes) {
    items.push({
      id: `bds-${ep.index}`,
      title: ep.title,
      subtitle: `बृहद् द्रव्य संग्रह · Episode #${ep.index}`,
      category: "Discourse",
      href: ep.url,
      external: true,
    });
  }

  for (const tk of discourses.vishapaharTalks) {
    items.push({
      id: `vsh-${tk.index}`,
      title: tk.title,
      subtitle: `विषापहार एवं जीवनोपयोगी प्रवचन · #${tk.index}`,
      category: "Discourse",
      href: tk.url,
      external: true,
    });
  }

  for (const tk of discourses.specialTalks) {
    items.push({
      id: `sp-${tk.id}`,
      title: tk.title,
      subtitle: "Special Topic Discourse",
      category: "Discourse",
      href: tk.url,
      external: true,
    });
  }

  for (const q of samadhan.items) {
    items.push({
      id: `qa-${q.index}`,
      title: q.question,
      subtitle: `Jigyasa Samadhan #${q.index} · ${q.platform}`,
      category: "Samadhan",
      href: q.answerUrl,
      external: true,
    });
  }

  for (const b of devotion.bhajans) {
    items.push({
      id: `bh-${b.id}`,
      title: b.title,
      subtitle: b.credits || "Bhajan & Stotra",
      category: "Devotion",
      href: b.url,
      external: true,
    });
  }

  for (const st of devotion.stotras) {
    items.push({
      id: `st-${st.id}`,
      title: st.title,
      subtitle: "Complete Sanskrit / Hindi Stotra Lyrics",
      category: "Devotion",
      href: `/devotion#${st.id}`,
      external: false,
    });
  }

  for (const aa of devotion.aartis) {
    items.push({
      id: `aa-${aa.id}`,
      title: aa.title,
      subtitle: aa.category,
      category: "Devotion",
      href: `/devotion#${aa.id}`,
      external: false,
    });
  }

  for (const ab of devotion.abhayKumarBhajans) {
    items.push({
      id: `ab-${ab.url}`,
      title: ab.title,
      subtitle: "डॉ. अभय कुमार जी जैन रचित भजन",
      category: "Devotion",
      href: ab.url,
      external: true,
    });
  }

  for (const g of library.pramukhGranths) {
    items.push({
      id: `pg-${g.id}`,
      title: g.title,
      subtitle: `${g.anuyog} · ${g.description.slice(0, 90)}`,
      category: "Scripture",
      href: g.url ?? "/library#pramukh-granths",
      external: Boolean(g.url),
    });
  }

  for (const pdf of library.jainGranthPdfs) {
    items.push({
      id: `pdf-${pdf.url}`,
      title: pdf.title,
      subtitle: pdf.subtitle || "Jain Granth PDF / Document",
      category: "Scripture",
      href: pdf.url,
      external: true,
    });
  }

  for (const ag of library.acharyaVishuddha.granths) {
    items.push({
      id: `ag-${ag.url}-${ag.title}`,
      title: ag.title,
      subtitle: `आचार्य श्री विशुद्ध सागर जी साहित्य · ${ag.subtitle}`.trim(),
      category: "Scripture",
      href: ag.url,
      external: true,
    });
  }

  for (const es of library.sahityaEssays) {
    items.push({
      id: `es-${es.id}`,
      title: es.title,
      subtitle: "आध्यात्मिक साहित्य निबंध (Read in Sanctuary)",
      category: "Scripture",
      href: `/library#${es.id}`,
      external: false,
    });
  }

  for (const sym of library.symposiums) {
    items.push({
      id: `sym-${sym.id}`,
      title: sym.title,
      subtitle: "Symposium & Institutional Talk",
      category: "Scripture",
      href: `/library#${sym.id}`,
      external: false,
    });
  }

  for (const doc of library.featuredDocuments) {
    items.push({
      id: `doc-${doc.title}`,
      title: doc.title,
      subtitle: `${doc.category} · ${doc.subtitle}`,
      category: "Scripture",
      href: doc.url,
      external: true,
    });
  }

  for (const cat of directory.categories) {
    for (const entry of cat.items) {
      items.push({
        id: `dir-${cat.id}-${entry.title}-${entry.url}`,
        title: entry.title,
        subtitle: `${cat.englishTitle}${entry.subtitle ? ` · ${entry.subtitle}` : ""}`,
        category: "Directory",
        href: entry.url,
        external: true,
      });
    }
  }

  for (const pg of pagesIndex) {
    items.push({
      id: `page-${pg.id}`,
      title: pg.title,
      subtitle: `${pg.source} · ${pg.linkCount} links`,
      category: "Archive Page",
      href: pg.appRoute,
      external: false,
    });
  }

  cachedIndex = items;
  return items;
}
