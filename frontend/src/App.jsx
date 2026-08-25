import React, { useState } from 'react'
import HeroGridCanvas from './components/HeroGridCanvas'
import FieldCanvas from './components/FieldCanvas'
import MenuEditor from './components/MenuEditor'
import { Globe, ExternalLink, Sparkles } from 'lucide-react'

export default function App() {
  const [activeTab, setActiveTab] = useState('home')
  const [lang, setLang] = useState('ku') // 'ku' | 'en'

  if (activeTab === 'create') {
    return <MenuEditor onBack={() => setActiveTab('home')} />
  }

  const t = {
    ku: {
      createMenu: 'دروستکردنی مێنیو',
      mainWebsite: 'ماڵپەڕی سەرەکی',
      heroTitle: 'جوانترین و ناوەزەترین مێنیوو دروست بکە بەئاسانترین شێوە و',
      heroHighlight: '١٠٠% بە خۆڕایی',
      heroSub: 'مێنیوی دیجیتاڵی بەرزترین کوالێتی و پرۆفێشناڵ دروستبکە و دەستکاری بکە بە هەموو شێوەیەکی ئاسان.',
      createNow: 'دروستکردنی مێنیو ئێستا',
      visitMain: 'سەردانی ماڵپەڕی سەرەکی'
    },
    en: {
      createMenu: 'Create Menu',
      mainWebsite: 'Main Website',
      heroTitle: 'Build the most beautiful & amazing menu easily and',
      heroHighlight: '100% Free',
      heroSub: 'Create, customize, and design high quality interactive menus instantly for your business.',
      createNow: 'Create Menu Now',
      visitMain: 'Visit Main Website'
    }
  }[lang]

  return (
    <div dir={lang === 'ku' ? 'rtl' : 'ltr'} className="min-h-screen flex flex-col bg-[#141413] text-[#faf9f5] relative font-['Space_Grotesk',sans-serif] overflow-x-hidden">
      {/* 3D Stacked Burger Logo System */}
      <FieldCanvas />

      {/* Interactive Background Grid Canvas */}
      <HeroGridCanvas />

      {/* ALWAYS LTR FIXED NAVBAR (Logo on Left, Links on Right regardless of language) */}
      <header dir="ltr" className="sticky top-0 z-50 border-b border-slate-800/80 bg-[#141413]/85 backdrop-blur-xl">
        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-16 sm:h-20 flex items-center justify-between">
          {/* IB Menu Logo (ALWAYS ON LEFT) */}
          <div
            onClick={() => setActiveTab('home')}
            className="flex items-center gap-2 sm:gap-3 cursor-pointer group flex-shrink-0"
          >
            <img src="/asset-1.svg" alt="IB Menu Logo" className="h-7 sm:h-9 w-auto object-contain filter drop-shadow-[0_0_8px_rgba(245,158,11,0.4)]" />
            <span className="font-extrabold text-lg sm:text-2xl tracking-tight text-[#faf9f5] flex items-center">
              <span className="text-amber-400">IB</span>
              <span className="ml-1 sm:ml-1.5 text-white">Menu</span>
            </span>
          </div>

          {/* Navigation Links Group (ALWAYS ON RIGHT: Create Menu -> Main Site -> Language Button) */}
          <nav className="flex items-center gap-1.5 sm:gap-6 text-xs sm:text-sm font-semibold">
            <button
              onClick={() => setActiveTab('create')}
              className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-slate-200 hover:text-amber-400 hover:bg-slate-800/60 transition-all active:scale-95 flex items-center gap-1 sm:gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 flex-shrink-0" />
              <span className="whitespace-nowrap">{t.createMenu}</span>
            </button>

            <a
              href="https://i-byte.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="px-2.5 py-1.5 sm:px-4 sm:py-2 rounded-xl text-slate-300 hover:text-amber-400 hover:bg-slate-800/60 transition-all active:scale-95 flex items-center gap-1 sm:gap-1.5"
            >
              <span className="whitespace-nowrap">{t.mainWebsite}</span>
              <ExternalLink className="w-3 h-3 sm:w-3.5 sm:h-3.5 opacity-70 flex-shrink-0" />
            </a>

            <button
              onClick={() => setLang(lang === 'ku' ? 'en' : 'ku')}
              className="px-2.5 py-1.5 sm:px-3.5 sm:py-1.5 rounded-xl bg-slate-800/90 hover:bg-slate-700 border border-slate-700/80 text-[11px] sm:text-xs font-bold text-amber-300 flex items-center gap-1 sm:gap-1.5 transition-all active:scale-95 shadow-sm flex-shrink-0"
              title="Switch Language"
            >
              <Globe className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-amber-400 flex-shrink-0" />
              <span>{lang === 'ku' ? 'English' : 'کوردی'}</span>
            </button>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 flex flex-col justify-center py-12 sm:py-16 relative z-20 my-auto">
        {activeTab === 'home' && (
          <div className="text-center flex flex-col items-center justify-center">
            {/* Logo Mark Anchor */}
            <div id="logoAnchor" className="w-[180px] h-[130px] mx-auto mb-1 flex items-center justify-center pointer-events-none" />

            {/* Typography Logo */}
            <div className="mb-4 flex items-center justify-center gap-3">
              <div className="w-1.5 h-10 sm:h-12 bg-amber-500 rounded-full shadow-[0_0_12px_rgba(245,158,11,0.6)]"></div>
              <h2 className="text-5xl sm:text-7xl font-extrabold tracking-tight text-[#faf9f5]">
                <span className="text-amber-400">IB</span> Menu
              </h2>
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-[#faf9f5] tracking-tight leading-relaxed sm:leading-[1.4] mb-6 max-w-3xl mx-auto px-2">
              {t.heroTitle}{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-orange-400 to-lime-400 font-black inline-block mt-1 sm:mt-0">
                {t.heroHighlight}
              </span>
            </h1>

            {/* Subtitle */}
            <p className="text-sm sm:text-base text-[rgba(250,249,245,0.7)] max-w-2xl leading-relaxed mb-8 font-normal px-4">
              {t.heroSub}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto">
              <button
                onClick={() => setActiveTab('create')}
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-extrabold text-base text-slate-950 bg-gradient-to-r from-amber-400 to-orange-400 hover:from-amber-300 hover:to-orange-300 transition-all shadow-xl shadow-amber-500/25 hover:shadow-amber-500/40 hover:-translate-y-0.5 active:translate-y-0 flex items-center justify-center gap-2"
              >
                <Sparkles className="w-5 h-5 text-slate-950" />
                <span>{t.createNow} &rarr;</span>
              </button>
              <a
                href="https://i-byte.tech"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-8 py-4 rounded-xl font-bold text-base text-[#faf9f5] bg-[#1c1c1b] border border-[rgba(250,249,245,0.15)] hover:border-amber-500/50 hover:text-amber-300 transition backdrop-blur-sm flex items-center justify-center gap-2"
              >
                <span>{t.visitMain}</span>
                <ExternalLink className="w-4 h-4 opacity-70" />
              </a>
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-[rgba(250,249,245,0.08)] bg-[#141413]/90 py-8 relative z-20 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[rgba(250,249,245,0.55)]">
          <div className="flex items-center gap-2">
            <span>© {new Date().getFullYear()} MenuBuilder. An</span>
            <span className="text-[#faf9f5] font-bold flex items-center gap-1">
              <span className="text-amber-400">IB</span> Menu
            </span>
            <span>project.</span>
          </div>

          <div className="flex items-center gap-6">
            <a
              href="https://i-byte.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-400 transition font-medium text-[rgba(250,249,245,0.8)]"
            >
              i-byte.tech
            </a>
            <a
              href="https://kurdan.i-byte.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-amber-400 transition font-medium text-[rgba(250,249,245,0.8)]"
            >
              kurdan.i-byte.tech
            </a>
          </div>
        </div>
      </footer>
    </div>
  )
}
