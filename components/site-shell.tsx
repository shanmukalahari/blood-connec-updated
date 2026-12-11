'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { Bell, Droplet, Info, Menu, X } from 'lucide-react'
import { getNotifications, getSession, logout } from '@/lib/api'
import { LanguageSwitcher, useLang } from '@/lib/i18n'

export type User = { id: string; role: string; name: string; email: string; [k: string]: any }

export function useSession() {
  const [user, setUser] = useState<User | null>(null)
  const [ready, setReady] = useState(false)
  useEffect(() => {
    setUser(getSession())
    setReady(true)
  }, [])
  return { user, ready, setUser }
}

export function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string
  title: string
  description?: string
}) {
  return (
    <div className="mb-8">
      <div className="eyebrow">{eyebrow}</div>
      <h1 className="section-title mt-2">{title}</h1>
      {description && (
        <p className="mt-3 max-w-2xl text-sm leading-6 text-muted-foreground sm:text-base">
          {description}
        </p>
      )}
    </div>
  )
}

export function Notice({ children }: { children: React.ReactNode }) {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-[#efdbde] bg-[#fbf8f8] p-4 text-sm leading-6 text-[#6e3e46]">
      <Info size={18} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  )
}

export function Shell({ children }: { children: React.ReactNode }) {
  const { user, setUser } = useSession()
  const { t } = useLang()
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [mobileMenu, setMobileMenu] = useState(false)

  const unread = user ? getNotifications(user.id).filter((n: any) => !n.is_read).length : 0

  const links: [string, string][] = [
    [t('navHome'), '/'],
    [t('navFindBlood'), '/?view=search'],
    [t('navPreScreening'), '/prescreening'],
    [t('navRequests'), '/requests'],
    [t('navDashboard'), '/dashboard'],
  ]

  return (
    <div className="min-h-screen flex flex-col font-sans bg-background">
      <div className="bg-primary px-4 py-2 text-center text-xs sm:text-sm font-medium text-primary-foreground">
        {t('banner')}
      </div>

      <header className="border-b border-border bg-background">
        <div className="container flex min-h-20 items-center justify-between gap-4 py-3">
          <Link
            href="/"
            className="flex items-center gap-2.5 no-underline whitespace-nowrap shrink-0"
            aria-label="BloodConnect home"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Droplet size={21} fill="currentColor" strokeWidth={1.5} />
            </span>
            <span className="font-display text-[19px] font-bold tracking-tight text-foreground">
              Blood<span className="text-primary">Connect</span>
            </span>
          </Link>

          <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
            {links.map(([l, h]) => (
              <Link key={h} href={h} className="nav-link">
                {l}
              </Link>
            ))}
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <LanguageSwitcher />

            {user ? (
              <>
                <button
                  type="button"
                  className="relative flex h-10 w-10 items-center justify-center rounded-lg hover:bg-muted"
                  aria-label={t('notifications')}
                  onClick={() => setOpen(!open)}
                >
                  <Bell size={18} />
                  {unread > 0 && (
                    <span className="absolute right-1.5 top-1.5 rounded-full bg-primary px-1.5 text-[10px] font-bold text-primary-foreground tabular-nums">
                      {unread}
                    </span>
                  )}
                </button>
                <span className="hidden sm:inline text-sm font-semibold text-foreground whitespace-nowrap">
                  {user.name.split(' ')[0]}
                </span>
                <button
                  type="button"
                  className="btn btn-outline hidden sm:inline-flex min-h-10 px-3.5 text-xs"
                  onClick={() => {
                    logout()
                    setUser(null)
                    router.push('/')
                  }}
                >
                  {t('logout')}
                </button>
              </>
            ) : (
              <div className="hidden sm:flex items-center gap-3">
                <Link href="/login" className="nav-link font-semibold text-foreground">
                  {t('login')}
                </Link>
                <Link href="/register" className="btn btn-primary min-h-10 px-4 text-xs">
                  {t('register')}
                </Link>
              </div>
            )}

            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-lg lg:hidden"
              aria-label={mobileMenu ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenu}
              onClick={() => setMobileMenu(!mobileMenu)}
            >
              {mobileMenu ? <X size={21} /> : <Menu size={21} />}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <nav
            aria-label="Mobile navigation"
            className="container flex flex-col gap-3 border-t border-border py-4 lg:hidden"
          >
            {links.map(([l, h]) => (
              <Link
                key={h}
                href={h}
                className="nav-link py-1"
                onClick={() => setMobileMenu(false)}
              >
                {l}
              </Link>
            ))}
            {user ? (
              <button
                type="button"
                className="nav-link py-1 text-left font-semibold text-primary"
                onClick={() => {
                  logout()
                  setUser(null)
                  setMobileMenu(false)
                  router.push('/')
                }}
              >
                {t('logout')} ({user.name.split(' ')[0]})
              </button>
            ) : (
              <div className="flex items-center gap-3 pt-2">
                <Link href="/login" className="btn btn-outline min-h-10 text-xs">
                  {t('login')}
                </Link>
                <Link href="/register" className="btn btn-primary min-h-10 text-xs">
                  {t('register')}
                </Link>
              </div>
            )}
          </nav>
        )}

        {open && user && (
          <div className="container pb-4">
            <div className="soft-shadow rounded-xl border border-border bg-background p-4">
              <strong>{t('notifications')}</strong>
              {getNotifications(user.id).length === 0 && (
                <p className="py-3 text-sm text-muted-foreground">Nothing yet.</p>
              )}
              {getNotifications(user.id).map((n: any) => (
                <p
                  key={n.id}
                  className="border-b border-border py-2 text-sm text-muted-foreground last:border-0"
                >
                  {n.message} <span className="text-xs">· {n.created_at}</span>
                </p>
              ))}
            </div>
          </div>
        )}
      </header>

      <div className="flex-1">{children}</div>

      <footer className="border-t border-border bg-background">
        <div className="container flex flex-col justify-between gap-2 py-6 text-sm leading-6 text-muted-foreground sm:flex-row">
          <p>{t('footerCopyright')}</p>
          <p>{t('footerDisclaimer')}</p>
        </div>
      </footer>
    </div>
  )
}

export const StatusPill = ({
  children,
  tone = 'muted',
}: {
  children: React.ReactNode
  tone?: 'green' | 'amber' | 'red' | 'muted'
}) => (
  <span
    className={`inline-flex items-center gap-1 text-xs font-semibold ${
      {
        green: 'text-[#15803d]',
        amber: 'text-[#b45309]',
        red: 'text-[#9b1c31]',
        muted: 'text-muted-foreground',
      }[tone]
    }`}
  >
    {children}
  </span>
)
