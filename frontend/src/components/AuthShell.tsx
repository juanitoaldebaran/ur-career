import type { ReactNode } from 'react'
import Logo from './Logo'
import { TechIcon } from './TechIcon'
import { ROADMAP_CONTENT } from '../data/roadmapContent'
import { TECH_ICONS } from '../data/techIcons'

const CAREERS: { slug: string; name: string }[] = [
  { slug: 'backend-software-engineer', name: 'Backend engineer' },
  { slug: 'frontend-software-engineer', name: 'Frontend engineer' },
  { slug: 'full-stack-engineer', name: 'Full-stack engineer' },
  { slug: 'mobile-engineer', name: 'Mobile engineer' },
  { slug: 'devops-engineer', name: 'DevOps engineer' },
  { slug: 'cloud-computing', name: 'Cloud computing' },
  { slug: 'data-scientist', name: 'Data scientist' },
  { slug: 'ai-engineer', name: 'AI engineer' },
]

/* Wordmark logos that can't be read inside a 32px disc. */
const ILLEGIBLE = new Set(['Express'])

/* The first few technologies of a roadmap that have a readable logo. */
function logosFor(slug: string) {
  const content = ROADMAP_CONTENT[slug]
  if (!content) return []
  return [...content.frameworks, ...content.languages].filter((name) => TECH_ICONS[name] && !ILLEGIBLE.has(name)).slice(0, 4)
}

interface AuthShellProps {
  title: string
  subtitle: string
  children: ReactNode
  footer: ReactNode
}

export default function AuthShell({ title, subtitle, children, footer }: AuthShellProps) {
  return (
    <div className="grid min-h-svh lg:grid-cols-2">
      <main className="flex flex-col px-5 py-5 sm:px-10 sm:py-7">
        <Logo className="min-h-11 self-start" />
        <div className="flex flex-1 justify-center py-8 sm:items-center">
          {/* 16px inputs stop iOS Safari zooming in on focus */}
          <div className="w-full max-w-sm [&_.input]:min-h-12 [&_.input]:text-base">
            <h1 className="text-[2rem] font-semibold leading-tight">{title}</h1>
            <p className="mt-2 text-base text-slate-600">{subtitle}</p>
            <div className="mt-8 [&_.btn]:min-h-12">{children}</div>
            <p className="mt-6 border-t border-line pt-4 text-sm text-slate-600">{footer}</p>
          </div>
        </div>
      </main>

      <aside aria-labelledby="auth-roadmaps" className="hidden bg-brand p-10 text-white lg:flex lg:flex-col lg:justify-center xl:p-16">
        <div className="mx-auto w-full max-w-md">
          <h2 id="auth-roadmaps" className="text-2xl font-semibold">
            Roadmaps for eight tech careers
          </h2>
          <ul className="mt-6 divide-y divide-white/20 border-y border-white/20">
            {CAREERS.map((career) => (
              <li key={career.slug} className="flex items-center justify-between gap-4 py-3">
                <span className="text-[15px] font-medium">{career.name}</span>
                <span className="flex gap-1.5">
                  {logosFor(career.slug).map((name) => (
                    <span key={name} title={name} className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
                      <TechIcon name={name} className="h-[18px] w-[18px]" />
                    </span>
                  ))}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </aside>
    </div>
  )
}
