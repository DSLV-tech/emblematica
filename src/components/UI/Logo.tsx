// Logo Emblematica: rosa dei venti composta da otto tessere di trencadís.
// Le stesse forme sono in public/icons/icon.svg, nelle icone PNG e in public/offline.html.

interface LogoProps {
    size?: 'sm' | 'lg' | 'xl'
    variant?: 'full' | 'symbol'
    /** Per i fondi scuri */
    dark?: boolean
}

const SIZES = {
    sm: { symbol: 36, name: 14, motto: 9 },
    lg: { symbol: 96, name: 30, motto: 16 },
    xl: { symbol: 148, name: 46, motto: 23 },
}

const CARDINAL_TILE = 'M42.7 28.72L37.14 15.31L50 1L62.86 15.31L57.3 28.72A22.5 22.5 0 0 0 42.7 28.72Z'
const DIAGONAL_TILE = 'M42.7 28.72L38.29 18.08L50 8.5L61.71 18.08L57.3 28.72A22.5 22.5 0 0 0 42.7 28.72Z'
const LETTER_E = 'M42.3 41.3H57.2V47H55.5C55 44.8 54 43.6 51.8 43.6H49.2V48.7H50.4C51.8 48.7 52.4 48 52.6 46.6H54V53H52.6C52.4 51.6 51.8 50.9 50.4 50.9H49.2V56.4H52.2C54.6 56.4 55.7 55.1 56.3 52.6H58L57.4 58.7H42.3V57.2L44.6 56.7V43.3L42.3 42.8Z'

const CREAM = '#F4EDE1'

export default function Logo({ size = 'lg', variant = 'full', dark = false }: LogoProps) {
    const s = SIZES[size]

    if (variant === 'symbol') {
        return (
            <svg width={s.symbol} height={s.symbol} viewBox="0 0 100 100" role="img" aria-label="Emblematica">
                <Mark dark={dark} />
            </svg>
        )
    }

    const width = s.name * 10
    const nameY = s.symbol + s.name * 1.45
    const mottoY = nameY + s.motto * 1.75
    const tracking = s.name * 0.09
    const serif = { textAnchor: 'middle', fontFamily: 'Fraunces, Georgia, serif' } as const

    return (
        <svg
            width={width}
            height={mottoY + s.motto * 0.5}
            viewBox={`0 0 ${width} ${mottoY + s.motto * 0.5}`}
            role="img"
            aria-label="Emblematica"
            style={{ maxWidth: '100%', height: 'auto' }}
        >
            {/* Un <g>, non un <svg> annidato: le regole CSS di chi lo ospita (svg { width: auto }) lo sposterebbero */}
            <g transform={`translate(${(width - s.symbol) / 2} 0) scale(${s.symbol / 100})`}>
                <Mark dark={dark} />
            </g>
            {/* La spaziatura segue anche l'ultima lettera: mezzo passo per ricentrare */}
            <text {...serif} x={(width + tracking) / 2} y={nameY} fontWeight="600" fontSize={s.name} letterSpacing={tracking} fill={dark ? CREAM : '#1F1F23'}>
                EMBLEMATICA
            </text>
            <text {...serif} x={width / 2} y={mottoY} fontStyle="italic" fontSize={s.motto} fill={dark ? '#C9A84C' : '#85651C'}>
                Scopri · Preserva · Racconta
            </text>
        </svg>
    )
}

function Mark({ dark }: { dark: boolean }) {
    return (
        <>
            {[0, 90, 180, 270].map(angle => (
                <path key={angle} d={CARDINAL_TILE} fill="#C9A84C" transform={`rotate(${angle} 50 50)`} />
            ))}
            {[45, 135, 225, 315].map(angle => (
                <path key={angle} d={DIAGONAL_TILE} fill="#B5532C" transform={`rotate(${angle} 50 50)`} />
            ))}
            <circle cx="50" cy="50" r="19.5" fill={dark ? CREAM : '#1F1F23'} />
            <path d={LETTER_E} fill={dark ? '#141416' : CREAM} />
        </>
    )
}
