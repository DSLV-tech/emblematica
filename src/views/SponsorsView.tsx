'use client'

import { Envelope, Handshake } from '@phosphor-icons/react'
import ViewHeader from '../components/UI/ViewHeader'
import { useLanguage } from '../context/LanguageContext'

interface SponsorsViewProps {
    onClose: () => void
}

export default function SponsorsView({ onClose }: SponsorsViewProps) {
    const { t } = useLanguage()

    return (
        <div className="fixed inset-0 md:inset-8 z-[3500] paper overflow-hidden flex flex-col animate-fade-in md:rounded-3xl md:shadow-2xl">
            <ViewHeader icon={Handshake} title={t('sponsors.become_partner')} onClose={onClose} />

            <div className="flex-1 overflow-y-auto custom-scrollbar">
                <div className="max-w-2xl mx-auto px-6 py-8">
                    <section className="panel-night rounded-3xl p-8">
                        <h2 className="font-serif text-3xl font-semibold text-balance mb-3">{t('sponsors.cta_title')}</h2>
                        <p className="font-sans text-base text-cream/80 leading-relaxed mb-8 max-w-md text-pretty">
                            {t('sponsors.cta_body')}
                        </p>
                        <a
                            href="mailto:info@barnaemblematica.com"
                            className="btn-gold inline-flex items-center gap-2 h-12 px-6 rounded-full font-sans font-semibold text-[15px]"
                        >
                            <Envelope size={18} aria-hidden />
                            {t('sponsors.cta_button')}
                        </a>
                    </section>
                </div>
            </div>
        </div>
    )
}
