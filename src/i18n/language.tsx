import { createContext, useCallback, useContext, useEffect, useState, type ReactNode } from 'react'
import { cn } from '@/lib/utils'

// Site language: English or Nepali. The choice is remembered in the browser.
//
// In a page:
//   const t = useT()
//   <h1>{t('Hello', 'नमस्ते')}</h1>
// or, for longer blocks:
//   <Tr en={<p>…</p>} ne={<p>…</p>} />

export type Lang = 'en' | 'ne'

const STORAGE_KEY = 'astrokarmaz-lang'

const LanguageContext = createContext<{ lang: Lang; setLang: (l: Lang) => void }>({
  lang: 'en',
  setLang: () => {},
})

function initialLang(): Lang {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === 'en' || saved === 'ne') return saved
  } catch { /* storage blocked */ }
  return 'en'
}

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>(initialLang)

  const setLang = useCallback((l: Lang) => {
    setLangState(l)
    try { localStorage.setItem(STORAGE_KEY, l) } catch { /* storage blocked */ }
  }, [])

  useEffect(() => {
    document.documentElement.lang = lang
  }, [lang])

  return <LanguageContext.Provider value={{ lang, setLang }}>{children}</LanguageContext.Provider>
}

export const useLang = () => useContext(LanguageContext)

/** Returns a picker: t(english, nepali) gives the one for the current language. */
export function useT() {
  const { lang } = useLang()
  return useCallback(<T,>(en: T, ne: T): T => (lang === 'ne' ? ne : en), [lang])
}

/** Shows `en` or `ne` depending on the current language. */
export function Tr({ en, ne }: { en: ReactNode; ne: ReactNode }) {
  const { lang } = useLang()
  return <>{lang === 'ne' ? ne : en}</>
}

/** English ⇄ नेपाली switch. */
export function LanguageSwitch({ className }: { className?: string }) {
  const { lang, setLang } = useLang()
  return (
    <div
      role="radiogroup"
      aria-label="Language / भाषा"
      className={cn('relative inline-flex rounded-full border border-border bg-secondary/60 p-0.5 text-sm', className)}
    >
      <span
        aria-hidden
        className={cn(
          'absolute inset-y-0.5 w-[calc(50%-2px)] rounded-full bg-primary shadow transition-transform duration-300',
          lang === 'ne' ? 'translate-x-full' : 'translate-x-0',
        )}
      />
      {(['en', 'ne'] as const).map(l => (
        <button
          key={l}
          type="button"
          role="radio"
          aria-checked={lang === l}
          onClick={() => setLang(l)}
          className={cn(
            'relative z-10 min-w-[4.5rem] rounded-full px-3 py-1 font-medium transition-colors',
            lang === l ? 'text-primary-foreground' : 'text-muted-foreground hover:text-foreground',
          )}
        >
          {l === 'en' ? 'English' : 'नेपाली'}
        </button>
      ))}
    </div>
  )
}

/** Writes a number in Devanagari digits when the page is in Nepali. */
export function digits(n: number | string, lang: 'en' | 'ne') {
  return lang === 'ne' ? String(n).replace(/\d/g, d => '०१२३४५६७८९'[Number(d)]) : String(n)
}
