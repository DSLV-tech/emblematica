'use client'

import {
    BookOpenText, Envelope, Heart, Info, MapTrifold, NavigationArrow, type Icon,
} from '@phosphor-icons/react'
import Logo from '../components/UI/Logo'
import ViewHeader from '../components/UI/ViewHeader'
import { useLanguage } from '../context/LanguageContext'
import type { TranslationKey } from '../i18n/translations'

interface AboutViewProps {
    onClose: () => void
}

type Item = { icon: Icon; title: TranslationKey; desc: TranslationKey }

const TIMELINE: { year: string; event: TranslationKey | null; desc: TranslationKey }[] = [
    { year: '1897', event: null,        desc: 'about.t1_desc' },   // Els Quatre Gats: nome proprio, non si traduce
    { year: '2003', event: 'about.t2',  desc: 'about.t2_desc' },
    { year: '2015', event: 'about.t3',  desc: 'about.t3_desc' },
    { year: '2024', event: 'about.t4',  desc: 'about.t4_desc' },
]

const VALUES: { title: TranslationKey; desc: TranslationKey }[] = [
    { title: 'about.v_memory',    desc: 'about.v_memory_desc' },
    { title: 'about.v_access',    desc: 'about.v_access_desc' },
    { title: 'about.v_community', desc: 'about.v_community_desc' },
    { title: 'about.v_sustain',   desc: 'about.v_sustain_desc' },
]

const FEATURES: Item[] = [
    { icon: MapTrifold,      title: 'about.f_map',     desc: 'about.f_map_desc' },
    { icon: BookOpenText,    title: 'about.f_stories', desc: 'about.f_stories_desc' },
    { icon: NavigationArrow, title: 'about.f_nav',     desc: 'about.f_nav_desc' },
    { icon: Heart,           title: 'about.f_fav',     desc: 'about.f_fav_desc' },
]

export default function AboutView({ onClose }: AboutViewProps) {
    const { t } = useLanguage()

    return (
        <div className="fixed inset-0 md:inset-8 z-[3500] paper overflow-hidden flex flex-col animate-fade-in md:rounded-3xl md:shadow-2xl">
            <ViewHeader icon={Info} title={t('about.title')} subtitle={t('about.subtitle')} onClose={onClose} />

            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="max-w-2xl mx-auto px-6 py-10 space-y-14">

                    {/* Hero */}
                    <div className="text-center space-y-6">
                        <div className="flex justify-center">
                            <Logo variant="full" size="lg" />
                        </div>
                        <p className="font-sans text-base text-anthracite/70 leading-relaxed max-w-md mx-auto text-pretty">
                            {t('about.intro')}
                        </p>
                    </div>

                    {/* Mission */}
                    <div
                        className="panel-night rounded-3xl p-8">
                        <h2 className="font-sans text-base font-medium text-gold mb-4">{t('about.mission')}</h2>
                        <blockquote className="font-serif italic text-2xl text-cream leading-snug text-pretty">
                            “{t('about.quote')}”
                        </blockquote>
                        <p className="font-sans text-sm text-cream/65 mt-4">— Emblematica</p>
                    </div>

                    {/* Values */}
                    <section>
                        <h2 className="font-serif text-2xl font-semibold text-anthracite mb-6">{t('about.values')}</h2>
                        <dl className="grid sm:grid-cols-2 gap-x-10 border-t border-anthracite/10">
                            {VALUES.map(v => (
                                <div key={v.title} className="py-5 border-b border-anthracite/10">
                                    <dt className="font-serif text-lg font-semibold text-anthracite mb-1">{t(v.title)}</dt>
                                    <dd className="font-sans text-sm text-anthracite/70 leading-relaxed">{t(v.desc)}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>

                    {/* Timeline */}
                    <section>
                        <h2 className="font-serif text-2xl font-semibold text-anthracite mb-8">{t('about.history')}</h2>
                        <ol className="space-y-6">
                            {TIMELINE.map(item => (
                                <li key={item.year} className="grid grid-cols-[4rem_1fr] gap-x-4">
                                    <span className="font-serif text-xl leading-6 text-gold-dark tabular-nums">{item.year}</span>
                                    <div>
                                        <h3 className="font-serif text-lg leading-6 font-semibold text-anthracite">
                                            {item.event ? t(item.event) : 'Els Quatre Gats'}
                                        </h3>
                                        <p className="font-sans text-sm text-anthracite/70 leading-relaxed mt-1">{t(item.desc)}</p>
                                    </div>
                                </li>
                            ))}
                        </ol>
                    </section>

                    {/* What we offer */}
                    <section>
                        <h2 className="font-serif text-2xl font-semibold text-anthracite mb-6">{t('about.offer')}</h2>
                        <div className="card-raised rounded-3xl divide-y divide-anthracite/[0.06]">
                            {FEATURES.map(f => (
                                <div key={f.title} className="flex items-start gap-4 px-6 py-5">
                                    <f.icon size={24} className="text-gold-dark flex-shrink-0 mt-0.5" />
                                    <div>
                                        <p className="font-sans text-sm font-semibold text-anthracite">{t(f.title)}</p>
                                        <p className="font-sans text-sm text-anthracite/70 mt-0.5 leading-relaxed">{t(f.desc)}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </section>

                    {/* Contact */}
                    <section className="rounded-3xl border border-gold/35 p-8 text-center bg-gold/[0.06]">
                        <h2 className="font-serif text-2xl font-semibold text-anthracite mb-2">{t('about.contact_title')}</h2>
                        <p className="font-sans text-sm text-anthracite/70 leading-relaxed mb-6 max-w-xs mx-auto">
                            {t('about.contact_body')}
                        </p>
                        <a
                            href="mailto:info@barnaemblematica.com"
                            className="inline-flex items-center gap-2 h-11 px-6 rounded-full bg-ink hover:bg-ink-3 text-cream font-sans font-semibold text-sm transition-colors"
                        >
                            <Envelope size={18} />
                            info@barnaemblematica.com
                        </a>
                    </section>

                    {/* Legal footnote */}
                    <p className="text-center font-sans text-xs text-anthracite/70 leading-relaxed pb-4">
                        © {new Date().getFullYear()} Emblematica. {t('about.rights')}<br />
                        {t('about.disclaimer')}
                    </p>

                </div>
            </div>
        </div>
    )
}
