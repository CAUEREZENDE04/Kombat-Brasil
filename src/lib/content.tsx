import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  RANKING_UPDATED_AT,
  events as staticEvents,
  featuredNews,
  licensingPlans,
  news as staticNews,
  rankedFighters,
  type LeagueEvent,
  type NewsItem,
  type RankedFighter,
} from "../data/site";

export type ContentFighter = RankedFighter & { id: number };
export type ContentEvent = LeagueEvent & { id: number; signups?: number };
export type ContentNews = NewsItem & { id: number; image?: string };
export type ContentEventResult = {
  id: number;
  eventId: number;
  modality?: string;
  athleteA: string;
  athleteB: string;
  winner?: string;
  method?: string;
  round?: string;
};
export type ContentPlan = {
  id: number;
  name: string;
  detail: string;
  price: string;
  highlight?: boolean;
};

export type Content = {
  fighters: ContentFighter[];
  events: ContentEvent[];
  news: { featured: ContentNews | null; items: ContentNews[] };
  plans: ContentPlan[];
  results: ContentEventResult[];
  rankingUpdatedAt: string;
};

const fallback: Content = {
  fighters: rankedFighters.map((fighter, i) => ({ ...fighter, id: i + 1 })),
  events: staticEvents.map((event, i) => ({ ...event, id: i + 1 })),
  news: {
    featured: { ...featuredNews, id: 1 },
    items: staticNews.map((item, i) => ({ ...item, id: i + 2 })),
  },
  plans: licensingPlans.map((plan, i) => ({ ...plan, id: i + 1 })),
  results: [],
  rankingUpdatedAt: RANKING_UPDATED_AT,
};

const ContentContext = createContext<Content>(fallback);

export function ContentProvider({ children }: { children: ReactNode }) {
  const [content, setContent] = useState<Content>(fallback);

  useEffect(() => {
    let alive = true;
    fetch("/api/content")
      .then((response) => (response.ok ? response.json() : null))
      .then((data: Content | null) => {
        // Só descarta a resposta quando ela não tem o formato esperado; listas
        // vazias são válidas e significam que o admin removeu tudo.
        if (!alive || !data || !Array.isArray(data.fighters)) return;
        setContent({
          fighters: data.fighters,
          events: data.events ?? [],
          news: { featured: data.news?.featured ?? null, items: data.news?.items ?? [] },
          plans: data.plans ?? [],
          results: data.results ?? [],
          rankingUpdatedAt: data.rankingUpdatedAt || fallback.rankingUpdatedAt,
        });
      })
      .catch(() => {
        /* mantém o conteúdo embutido quando a API não responde */
      });
    return () => {
      alive = false;
    };
  }, []);

  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useContent() {
  return useContext(ContentContext);
}
