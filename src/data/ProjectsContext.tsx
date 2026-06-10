import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import { supabase } from '@/lib/supabase'
import { projects as staticProjects, type Project } from '@/data/portfolio'
import { useLang } from '@/i18n/LanguageContext'
import type { Lang } from '@/i18n/translations'

/** Row shape coming back from Supabase `projects` table. */
type Row = {
  slug: string
  title: string
  category: string
  year: string
  description: string
  tags: string[]
  accent: string
  image: string
  role: string
  client: string
  duration: string
  live_url: string
  repo_url: string
  overview: string
  challenge: string
  solution: string
  result: string
  features: string[]
  gallery: string[]
  title_en: string
  category_en: string
  description_en: string
  overview_en: string
  challenge_en: string
  solution_en: string
  result_en: string
  features_en: string[]
  position: number
}

/** Map a DB row → the app's Project type, picking the language. */
function rowToProject(r: Row, lang: Lang): Project {
  const en = lang === 'en'
  const pick = (fr: string, enVal: string) => (en && enVal ? enVal : fr)
  const pickArr = (fr: string[], enVal: string[]) =>
    en && enVal?.length ? enVal : fr
  return {
    id: r.slug,
    title: pick(r.title, r.title_en),
    category: pick(r.category, r.category_en),
    year: r.year,
    description: pick(r.description, r.description_en),
    tags: r.tags ?? [],
    accent: r.accent,
    image: r.image,
    href: `/projet/${r.slug}`,
    role: r.role,
    client: r.client,
    duration: r.duration,
    liveUrl: r.live_url,
    repoUrl: r.repo_url,
    overview: pick(r.overview, r.overview_en),
    challenge: pick(r.challenge, r.challenge_en),
    solution: pick(r.solution, r.solution_en),
    result: pick(r.result, r.result_en),
    features: pickArr(r.features, r.features_en),
    gallery: r.gallery ?? [],
  }
}

type Ctx = {
  projects: Project[]
  getProject: (id: string) => Project | undefined
  loading: boolean
}

const ProjectsContext = createContext<Ctx | null>(null)

export function ProjectsProvider({ children }: { children: ReactNode }) {
  const { lang } = useLang()
  const [rows, setRows] = useState<Row[] | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let alive = true
    if (!supabase) {
      setLoading(false)
      return
    }
    supabase
      .from('projects')
      .select('*')
      .eq('published', true)
      .order('position', { ascending: true })
      .then(({ data, error }) => {
        if (!alive) return
        if (!error && data && data.length) setRows(data as Row[])
        setLoading(false)
      })
    return () => {
      alive = false
    }
  }, [])

  // Use DB rows if we got any; otherwise fall back to the bundled static list.
  const projects: Project[] = rows
    ? rows.map((r) => rowToProject(r, lang))
    : staticProjects

  const getProject = (id: string) => projects.find((p) => p.id === id)

  return (
    <ProjectsContext.Provider value={{ projects, getProject, loading }}>
      {children}
    </ProjectsContext.Provider>
  )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useProjects() {
  const ctx = useContext(ProjectsContext)
  if (!ctx) throw new Error('useProjects must be used within ProjectsProvider')
  return ctx
}
