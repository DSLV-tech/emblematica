'use client'

import { useState } from 'react'
import type { Locale, AppUser } from '../types'
import { useLanguage } from '../context/LanguageContext'
import AudioPlayer from '../components/UI/AudioPlayer'
import ClaimModal from '../components/UI/ClaimModal'
import CategoryIcon from '../components/UI/CategoryIcon'
import {
  CaretLeft, CheckCircle, Clock, FacebookLogo, Globe, Heart, HouseLine, InstagramLogo, MapPin, MapTrifold, SealCheck, Stamp, X,
} from '@phosphor-icons/react'

interface DetailViewProps {
  locale: Locale
  isFavorite: boolean
  onBack: () => void
  onToggleFavorite: (id: string) => void
  onNavigate?: (locale: Locale) => void
  onCheckIn?: (locale: Locale) => void
  hasStamp?: boolean
  checkingIn?: boolean
  user?: AppUser | null
}

const actionCx = 'flex-auto min-h-12 px-2.5 py-2 rounded-full font-sans font-semibold text-sm leading-tight flex items-center justify-center gap-1.5 transition-[background-color,border-color,transform] duration-150 active:scale-[0.98]'

const FALLBACK_IMG =
  "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='400'%3E%3Crect width='800' height='400' fill='%2326262B'/%3E%3C/svg%3E"

export default function DetailView({ locale, isFavorite, onBack, onToggleFavorite, onNavigate, onCheckIn, hasStamp, checkingIn, user }: DetailViewProps) {
  const [imgError, setImgError] = useState(false)
  const [navigating, setNavigating] = useState(false)
  const [showClaim, setShowClaim] = useState(false)
  const { t } = useLanguage()

  const openMaps = () => {
    const { lat, lng } = locale.coordinates
    const url = `https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}&destination_place_id=${encodeURIComponent(locale.name)}`
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const handleNavigate = async () => {
    if (onNavigate) {
      setNavigating(true)
      await onNavigate(locale)
      setNavigating(false)
    } else {
      openMaps()
    }
  }

  const paragraphs = locale.full_story.split('\n\n').filter(Boolean)

  // Solo foto vere del locale: la copertina è già in testa alla pagina
  const gallery = (locale.gallery ?? []).filter(img => img && img !== locale.image_url)

  const hasSocials = !!locale.social?.website || !!locale.social?.instagram || !!locale.social?.facebook

  return (
    <div className="fixed inset-0 md:inset-8 z-[3000] overflow-y-auto paper animate-fade-in custom-scrollbar md:rounded-3xl md:shadow-2xl">
      {/* Hero Header */}
      <div className="relative h-[50vh] sm:h-[60vh] w-full overflow-hidden">
        <img
          src={imgError ? FALLBACK_IMG : locale.image_url}
          alt={locale.name}
          className="w-full h-full object-cover"
          onError={() => setImgError(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-anthracite via-anthracite/20 to-transparent" />

        {/* Top Controls */}
        <div className="absolute top-0 inset-x-0 px-5 pb-5 flex justify-between items-center z-10" style={{ paddingTop: 'max(20px, env(safe-area-inset-top))' }}>
          <button
            onClick={onBack}
            aria-label={t('generic.back')}
            className="w-11 h-11 rounded-full bg-black/30 border border-white/20 text-white flex items-center justify-center backdrop-blur-md hover:bg-black/45 transition-colors"
          >
            <CaretLeft size={22} className="rtl:rotate-180" />
          </button>

          <button
            onClick={() => onToggleFavorite(locale.id)}
            aria-pressed={isFavorite}
            aria-label={isFavorite ? t('locale.remove_favorite') : t('locale.add_favorite')}
            className={`
              w-11 h-11 rounded-full border flex items-center justify-center backdrop-blur-md transition-colors
              ${isFavorite ? 'bg-terracotta border-terracotta text-cream' : 'bg-black/30 border-white/20 text-white hover:bg-black/45'}
            `}
          >
            <Heart size={22} weight={isFavorite ? 'fill' : 'light'} />
          </button>
        </div>

        {/* Hero Title Container */}
        <div className="absolute bottom-0 left-0 right-0 pb-14">
          <div className="max-w-4xl mx-auto px-6 sm:px-8 flex flex-col items-start">
            <h1 className="font-display text-4xl sm:text-6xl font-semibold text-cream leading-[1.05] text-balance mb-3">
              {locale.name}
            </h1>
            <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-cream/85 font-sans text-sm">
              {locale.founded_year && (
                <span className="flex items-center gap-1.5">
                  <Clock size={16} />
                  {t('detail.founded_since')} {locale.founded_year}
                </span>
              )}
              <span className="flex items-center gap-1.5">
                <CategoryIcon category={locale.category} size={16} />
                {t(`cat.${locale.category}`)}
              </span>
              {locale.protected && (
                <span className="flex items-center gap-1.5 text-gold font-medium">
                  <SealCheck size={16} weight="regular" />
                  {t('locale.protected')}
                </span>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Layout */}
      <div className="relative max-w-4xl mx-auto px-6 sm:px-8 -mt-8 pb-12">
        {/* Info Card Overlapping Hero */}
        <div className="card-raised rounded-3xl p-6 sm:p-8 mb-10 relative z-20">
          <div className="flex flex-col sm:flex-row gap-6 justify-between items-start sm:items-center">
            <div className="flex items-start gap-4 flex-1">
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center flex-shrink-0 border border-gold/20 text-gold-dark">
                <MapPin size={24} />
              </div>
              <div>
                <p className="font-sans text-xs text-anthracite/70 font-semibold mb-1">{t('detail.address_label')}</p>
                <p className="font-serif text-anthracite text-lg">{locale.address}</p>
              </div>
            </div>

            {hasSocials && (
              <div className="flex items-center gap-3">
                {locale.social?.website && (
                  <a href={locale.social.website} target="_blank" rel="noreferrer" aria-label={`${locale.name}: website`} className="w-11 h-11 rounded-full bg-anthracite/5 flex items-center justify-center text-anthracite/70 hover:bg-ink hover:text-cream transition-colors">
                    <Globe size={18} />
                  </a>
                )}
                {locale.social?.instagram && (
                  <a href={locale.social.instagram} target="_blank" rel="noreferrer" aria-label={`${locale.name}: instagram`} className="w-11 h-11 rounded-full bg-anthracite/5 flex items-center justify-center text-anthracite/70 hover:bg-ink hover:text-cream transition-colors">
                    <InstagramLogo size={18} />
                  </a>
                )}
                {locale.social?.facebook && (
                  <a href={locale.social.facebook} target="_blank" rel="noreferrer" aria-label={`${locale.name}: facebook`} className="w-11 h-11 rounded-full bg-anthracite/5 flex items-center justify-center text-anthracite/70 hover:bg-ink hover:text-cream transition-colors">
                    <FacebookLogo size={18} />
                  </a>
                )}
              </div>
            )}
          </div>
        </div>

        {/* Two Column Layout for Desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Main Content (Story) */}
          <div className="lg:col-span-2 space-y-8">
            <h2 className="font-serif text-3xl font-semibold text-anthracite">{t('detail.story')}</h2>

            <p className="font-serif text-xl text-anthracite leading-relaxed text-pretty">
              {locale.description}
            </p>

            <div className="space-y-6">
              {paragraphs.map((para, i) => (
                <p key={i} className="font-sans text-base text-anthracite/80 leading-[1.75]">
                  {para}
                </p>
              ))}
            </div>

            {/* Audio Story Player */}
            <div className="pt-6 border-t border-anthracite/10">
              <AudioPlayer text={locale.full_story} localeName={locale.name} />
            </div>
          </div>

          {gallery.length > 0 && (
            <section className="lg:col-span-1">
              <h2 className="font-serif text-xl font-semibold text-anthracite mb-4">{t('detail.gallery')}</h2>
              <div className="space-y-4">
                {gallery.map((img, idx) => (
                  <img key={img} src={img} alt={`${locale.name}, ${idx + 1}`} loading="lazy" className="w-full aspect-[4/3] rounded-2xl object-cover" />
                ))}
              </div>
            </section>
          )}
        </div>
      </div>


      {/* Claim this venue section */}
      {user && (
        <div className="max-w-4xl mx-auto px-6 sm:px-8 pb-10">
          <button
            onClick={() => setShowClaim(true)}
            className="w-full flex items-center justify-center gap-2 py-3 rounded-2xl border border-gold-dark/30 hover:bg-gold/10 transition-colors"
          >
            <HouseLine size={20} className="text-gold-dark" />
            <span className="font-sans text-sm font-semibold text-gold-dark">{t('detail.claim_venue')}</span>
          </button>
        </div>
      )}

      {/* Claim Modal */}
      {showClaim && user && (
        <ClaimModal locale={locale} user={user} onClose={() => setShowClaim(false)} />
      )}

      {/* Barra azioni: nel flusso, così non copre mai il testo */}
      <div
        className="sticky bottom-0 z-30 bg-cream border-t border-anthracite/10 px-3.5 pt-3"
        style={{ paddingBottom: 'max(12px, env(safe-area-inset-bottom))' }}
      >
        <div className="flex gap-2 max-w-xl mx-auto">
          {onCheckIn && (
            <button
              onClick={() => onCheckIn(locale)}
              disabled={hasStamp || checkingIn}
              className={`${actionCx} border border-anthracite/20 bg-card text-anthracite hover:border-anthracite/40 disabled:text-gold-dark disabled:border-gold-dark/40 disabled:cursor-default`}
            >
              {checkingIn ? (
                <span className="w-4 h-4 border-2 border-anthracite/25 border-t-anthracite rounded-full animate-spin" />
              ) : hasStamp ? (
                <CheckCircle size={18} weight="fill" className="flex-shrink-0" />
              ) : (
                <Stamp size={18} className="flex-shrink-0" />
              )}
              {checkingIn ? t('detail.checking_gps') : hasStamp ? t('detail.already_stamped') : t('detail.stamp_passport')}
            </button>
          )}

          <button onClick={handleNavigate} disabled={navigating} className={`${actionCx} btn-gold disabled:opacity-70`}>
            {navigating ? (
              <span className="w-4 h-4 border-2 border-ink/25 border-t-ink rounded-full animate-spin" />
            ) : (
              <MapTrifold size={18} className="flex-shrink-0" />
            )}
            {navigating ? t('detail.calculating_route') : onNavigate ? t('detail.navigate') : t('detail.open_maps')}
          </button>
        </div>
      </div>
    </div>
  )
}
