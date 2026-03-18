'use client'

import { useEffect, useRef, useState } from 'react'
import { motion } from 'framer-motion'

interface AnimatedCoupleProps {
  className?: string
}

export function AnimatedCouple({ className }: AnimatedCoupleProps) {
  const containerRef = useRef<HTMLDivElement>(null)
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 })
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
    const handleMouseMove = (e: MouseEvent) => {
      if (!containerRef.current) return
      const rect = containerRef.current.getBoundingClientRect()
      const x = (e.clientX - rect.left) / rect.width
      const y = (e.clientY - rect.top) / rect.height
      setMousePos({ x: Math.max(0, Math.min(1, x)), y: Math.max(0, Math.min(1, y)) })
    }
    window.addEventListener('mousemove', handleMouseMove)
    return () => window.removeEventListener('mousemove', handleMouseMove)
  }, [])

  // Eye pupils track the cursor — clamped to small range
  const clamp = (v: number, min: number, max: number) => Math.max(min, Math.min(max, v))

  // Girl on left — eyes look slightly toward cursor
  const girlPupilX = clamp((mousePos.x - 0.25) * 10, -4, 4)
  const girlPupilY = clamp((mousePos.y - 0.5) * 8, -3, 3)

  // Boy on right — eyes look slightly toward cursor
  const boyPupilX = clamp((mousePos.x - 0.75) * 10, -4, 4)
  const boyPupilY = clamp((mousePos.y - 0.5) * 8, -3, 3)

  return (
    <div
      ref={containerRef}
      className={`relative w-full h-full overflow-hidden ${className}`}
      style={{ cursor: 'none' }}
    >
      {/* Deep warm background */}
      <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse at 50% 30%, #1a0a00 0%, #0d0500 60%, #000 100%)' }} />

      {/* Warm glow spots */}
      <div className="absolute top-1/3 left-1/4 w-72 h-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(255,107,0,0.18) 0%, transparent 70%)' }} />
      <div className="absolute top-1/3 right-1/4 w-72 h-72 rounded-full" style={{ background: 'radial-gradient(circle, rgba(192,57,43,0.15) 0%, transparent 70%)' }} />
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-96 h-40 rounded-full" style={{ background: 'radial-gradient(circle, rgba(243,156,18,0.12) 0%, transparent 70%)' }} />

      {/* Floating marigold petals */}
      {mounted && [
        { x: '18%', delay: 0,   size: 10, color: '#FF6B00' },
        { x: '35%', delay: 0.8, size: 8,  color: '#F39C12' },
        { x: '50%', delay: 1.6, size: 6,  color: '#C0392B' },
        { x: '65%', delay: 0.4, size: 9,  color: '#FF6B00' },
        { x: '80%', delay: 1.2, size: 7,  color: '#F39C12' },
      ].map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full"
          style={{ left: p.x, bottom: '10%', width: p.size, height: p.size, background: p.color, opacity: 0.7 }}
          animate={{ y: [0, -120, -240], opacity: [0, 0.8, 0], scale: [1, 1.2, 0.8] }}
          transition={{ duration: 3.5, repeat: Infinity, delay: p.delay, ease: 'easeOut' }}
        />
      ))}

      {/* Ground / platform */}
      <div className="absolute bottom-[13%] left-[5%] right-[5%] h-1 rounded-full" style={{ background: 'linear-gradient(90deg, transparent, rgba(243,156,18,0.4), transparent)' }} />

      {/* === GIRL CHARACTER (left) === */}
      <motion.div
        initial={{ x: -60, opacity: 0 }}
        animate={{ x: 0, opacity: 1, y: [0, -3, 0] }}
        transition={{ duration: 0.9, ease: 'easeOut' }}
        className="absolute"
        style={{ left: '4%', bottom: '13%' }}
      >
        <motion.div initial={{ x: -60, opacity: 0 }} animate={{ x: 0, opacity: 1 }} transition={{ duration: 0.9 }}>
          <svg width="190" height="310" viewBox="0 0 190 310" fill="none" xmlns="http://www.w3.org/2000/svg">
            {/* Shadow */}
            <ellipse cx="95" cy="305" rx="55" ry="6" fill="rgba(0,0,0,0.35)" />

            {/* Body — modern blazer + trousers */}
            <path d="M48 185 Q95 176 142 185 L145 238 Q95 230 45 238 Z" fill="#263238" />
            {/* Blazer lapels */}
            <path d="M76 187 Q87 203 95 218 Q86 216 78 219" fill="#1B2428" />
            <path d="M114 187 Q103 203 95 218 Q104 216 112 219" fill="#1B2428" />
            {/* Inner top */}
            <path d="M84 188 Q95 196 106 188 L108 235 Q95 238 82 235 Z" fill="#FF8F00" />
            {/* Trousers */}
            <path d="M45 238 Q95 230 145 238 L150 308 H96 L92 262 H98 L94 308 H40 Z" fill="#020617" />
            {/* Trouser crease */}
            <path d="M95 240 L95 308" stroke="#1E293B" strokeWidth="2" />
            {/* Shoe hints */}
            <ellipse cx="72" cy="307" rx="12" ry="4" fill="#D1D5DB" />
            <ellipse cx="118" cy="307" rx="12" ry="4" fill="#D1D5DB" />

            {/* Neck */}
            <rect x="80" y="165" width="30" height="22" rx="12" fill="#D4956A" />

            {/* Head */}
            <ellipse cx="95" cy="136" rx="43" ry="47" fill="#D4956A" />

            {/* Hair — long, black, side-parted */}
            <path d="M50 110 Q52 60 95 55 Q138 60 140 110 Q138 80 130 70 Q110 55 95 55 Q80 55 60 70 Q52 80 50 110 Z" fill="#1A1A1A" />
            {/* Hair sides */}
            <path d="M50 110 Q42 150 48 195 Q50 170 55 155 Q52 135 52 115" fill="#1A1A1A" />
            <path d="M140 110 Q148 150 142 195 Q140 170 135 155 Q138 135 138 115" fill="#1A1A1A" />
            {/* Ponytail hint at back */}
            <ellipse cx="95" cy="62" rx="16" ry="10" fill="#1A1A1A" />

            {/* Eyebrows */}
            <path d="M70 116 Q80 112 90 115" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" fill="none" />
            <path d="M100 115 Q110 112 120 116" stroke="#1A1A1A" strokeWidth="2.5" strokeLinecap="round" fill="none" />

            {/* Eyes — whites */}
            <ellipse cx="80" cy="126" rx="11" ry="8.5" fill="white" />
            <ellipse cx="110" cy="126" rx="11" ry="8.5" fill="white" />
            {/* Iris */}
            <circle cx={80 + girlPupilX} cy={126 + girlPupilY} r="6" fill="#3E2723" />
            <circle cx={110 + girlPupilX} cy={126 + girlPupilY} r="6" fill="#3E2723" />
            {/* Pupils */}
            <circle cx={80 + girlPupilX} cy={126 + girlPupilY} r="3" fill="#0D0D0D" />
            <circle cx={110 + girlPupilX} cy={126 + girlPupilY} r="3" fill="#0D0D0D" />
            {/* Eye shine */}
            <circle cx={82 + girlPupilX} cy={124 + girlPupilY} r="1.5" fill="white" />
            <circle cx={112 + girlPupilX} cy={124 + girlPupilY} r="1.5" fill="white" />
            {/* Eyelashes */}
            <path d="M70 118 Q75 115 80 118" stroke="#1A1A1A" strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M100 118 Q105 115 110 118" stroke="#1A1A1A" strokeWidth="2" fill="none" strokeLinecap="round" />

            {/* Nose */}
            <path d="M93 138 Q91 148 95 150 Q99 148 97 138" stroke="#B07A50" strokeWidth="1.5" fill="none" strokeLinecap="round" />

            {/* Smile */}
            <path d="M80 158 Q95 170 110 158" stroke="#A0522D" strokeWidth="2.5" fill="none" strokeLinecap="round" />
            {/* Lip fill */}
            <path d="M80 158 Q95 165 110 158 Q95 170 80 158 Z" fill="#C0392B" fillOpacity="0.5" />

            {/* Blush */}
            <ellipse cx="68" cy="148" rx="10" ry="6" fill="#FF8A80" fillOpacity="0.35" />
            <ellipse cx="122" cy="148" rx="10" ry="6" fill="#FF8A80" fillOpacity="0.35" />

            {/* Earrings */}
            <circle cx="50" cy="137" r="3" fill="#F1F5F9" />

            {/* Right arm (gesture reaching slightly toward center) */}
            <path d="M145 200 Q165 210 168 235 Q165 258 150 270" stroke="#D4956A" strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M145 200 Q165 210 168 235 Q165 258 150 270" stroke="#374151" strokeWidth="5" strokeLinecap="round" fill="none" opacity="0.45" />
            <ellipse cx="154" cy="246" rx="5" ry="3" fill="#E5E7EB" transform="rotate(20 154 246)" />

            {/* Left arm at side */}
            <path d="M60 195 Q42 215 40 245 Q42 265 50 275" stroke="#D4956A" strokeWidth="14" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>
      </motion.div>

      {/* === BOY CHARACTER (right) === */}
      <motion.div
        className="absolute"
        style={{ right: '4%', bottom: '13%' }}
        initial={{ x: 60, opacity: 0 }}
        animate={{ x: 0, opacity: 1, y: [0, -3, 0] }}
        transition={{ duration: 0.9, ease: 'easeOut', delay: 0.15 }}
      >
        <svg width="190" height="310" viewBox="0 0 190 310" fill="none" xmlns="http://www.w3.org/2000/svg">
          {/* Shadow */}
          <ellipse cx="95" cy="305" rx="55" ry="6" fill="rgba(0,0,0,0.35)" />

          {/* Body — modern bomber jacket + tee */}
          <path d="M46 185 Q95 176 144 185 L148 238 Q95 230 42 238 Z" fill="#111827" />
          {/* Jacket zipper + collar */}
          <path d="M76 186 Q95 202 114 186" stroke="#374151" strokeWidth="2" fill="none" />
          <line x1="95" y1="186" x2="95" y2="240" stroke="#4B5563" strokeWidth="2" />
          {/* Inner tee */}
          <path d="M80 186 Q95 196 110 186 L112 236 Q95 240 78 236 Z" fill="#F8FAFC" />
          {/* Jeans */}
          <path d="M42 238 Q95 230 148 238 L154 308 H98 L94 264 H96 L92 308 H36 Z" fill="#1E3A8A" />
          <line x1="95" y1="242" x2="95" y2="308" stroke="#172554" strokeWidth="2" />
          {/* Sneaker hints */}
          <ellipse cx="74" cy="307" rx="12" ry="4" fill="#F8FAFC" />
          <ellipse cx="116" cy="307" rx="12" ry="4" fill="#F8FAFC" />

          {/* Neck */}
          <rect x="80" y="162" width="30" height="25" rx="12" fill="#E1B48E" />

          {/* Head */}
          <ellipse cx="95" cy="131" rx="45" ry="48" fill="#E1B48E" />

          {/* Hair — short, neat, slightly wavy */}
          <path d="M47 115 Q50 65 95 58 Q140 65 143 115 Q138 75 120 65 Q105 58 95 58 Q85 58 70 65 Q52 75 47 115 Z" fill="#1A1A1A" />
          <path d="M47 115 Q44 105 46 95 Q50 78 55 72 Q48 90 48 110" fill="#1A1A1A" />
          <path d="M143 115 Q146 105 144 95 Q140 78 135 72 Q142 90 142 110" fill="#1A1A1A" />

          {/* Eyebrows — thicker, straight */}
          <path d="M67 114 Q78 110 89 113" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M101 113 Q112 110 123 114" stroke="#1A1A1A" strokeWidth="3" strokeLinecap="round" fill="none" />

          {/* Eyes — whites */}
          <ellipse cx="78" cy="124" rx="11.5" ry="9" fill="white" />
          <ellipse cx="112" cy="124" rx="11.5" ry="9" fill="white" />
          {/* Iris */}
          <circle cx={78 + boyPupilX} cy={124 + boyPupilY} r="6" fill="#3E2723" />
          <circle cx={112 + boyPupilX} cy={124 + boyPupilY} r="6" fill="#3E2723" />
          {/* Pupils */}
          <circle cx={78 + boyPupilX} cy={124 + boyPupilY} r="3.5" fill="#0D0D0D" />
          <circle cx={112 + boyPupilX} cy={124 + boyPupilY} r="3.5" fill="#0D0D0D" />
          {/* Eye shine */}
          <circle cx={80 + boyPupilX} cy={122 + boyPupilY} r="1.5" fill="white" />
          <circle cx={114 + boyPupilX} cy={122 + boyPupilY} r="1.5" fill="white" />

          {/* Nose */}
          <path d="M93 138 Q90 150 95 153 Q100 150 97 138" stroke="#B7845E" strokeWidth="1.8" fill="none" strokeLinecap="round" />

          {/* Smile */}
          <path d="M80 160 Q95 173 110 160" stroke="#8D5524" strokeWidth="2.5" fill="none" strokeLinecap="round" />
          <path d="M80 160 Q95 168 110 160 Q95 172 80 160 Z" fill="#C0392B" fillOpacity="0.45" />

          {/* Blush */}
          <ellipse cx="65" cy="148" rx="10" ry="6" fill="#FF8A80" fillOpacity="0.25" />
          <ellipse cx="125" cy="148" rx="10" ry="6" fill="#FF8A80" fillOpacity="0.25" />

          {/* Left arm reaching slightly toward center */}
          <path d="M45 195 Q25 215 22 245 Q25 265 38 278" stroke="#E1B48E" strokeWidth="15" strokeLinecap="round" fill="none" />
          <path d="M45 195 Q25 215 22 245 Q25 265 38 278" stroke="#111827" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.55" />

          {/* Right arm at side */}
          <path d="M145 195 Q163 215 165 245 Q162 268 150 278" stroke="#E1B48E" strokeWidth="15" strokeLinecap="round" fill="none" />
          <path d="M145 195 Q163 215 165 245 Q162 268 150 278" stroke="#1D4ED8" strokeWidth="6" strokeLinecap="round" fill="none" opacity="0.55" />
        </svg>
      </motion.div>

      {/* === CENTER HEART === */}
      <motion.div
        className="absolute left-1/2 -translate-x-1/2"
        style={{ bottom: '42%' }}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.9, type: 'spring', stiffness: 200 }}
      >
        <motion.div
          animate={{ scale: [1, 1.18, 1], y: [0, -6, 0] }}
          transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
        >
          <svg width="56" height="52" viewBox="0 0 56 52" fill="none">
            <defs>
              <radialGradient id="heartGrad" cx="50%" cy="30%" r="60%">
                <stop offset="0%" stopColor="#FF6B00" />
                <stop offset="100%" stopColor="#C0392B" />
              </radialGradient>
            </defs>
            <path d="M28 48 C28 48 4 32 4 17 C4 9 10 3 18 3 C22 3 26 5 28 9 C30 5 34 3 38 3 C46 3 52 9 52 17 C52 32 28 48 28 48 Z" fill="url(#heartGrad)" />
            <path d="M14 14 Q16 8 22 10" stroke="rgba(255,255,255,0.4)" strokeWidth="2" strokeLinecap="round" fill="none" />
          </svg>
        </motion.div>
      </motion.div>

      {/* Dashed connection string */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none" style={{ zIndex: 5 }}>
        <defs>
          <linearGradient id="stringGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#00695C" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#F39C12" stopOpacity="0.9" />
            <stop offset="100%" stopColor="#E65100" stopOpacity="0.8" />
          </linearGradient>
        </defs>
        <motion.path
          d="M 168 185 Q 220 175 280 185"
          stroke="url(#stringGrad)"
          strokeWidth="2.5"
          fill="none"
          strokeDasharray="10 6"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 1.4, delay: 1.1 }}
        />
      </svg>

      {/* Floating sparkles / stars */}
      {mounted && [
        { x: '22%', y: '22%', d: 0,   s: 14, color: '#F39C12' },
        { x: '75%', y: '18%', d: 0.5, s: 10, color: '#FF6B00' },
        { x: '50%', y: '15%', d: 1.1, s: 12, color: '#C0392B' },
        { x: '30%', y: '65%', d: 0.7, s: 8,  color: '#F39C12' },
        { x: '68%', y: '70%', d: 1.4, s: 9,  color: '#00695C' },
      ].map((sp, i) => (
        <motion.div
          key={i}
          className="absolute select-none pointer-events-none"
          style={{ left: sp.x, top: sp.y, fontSize: sp.s, color: sp.color, lineHeight: 1 }}
          animate={{ scale: [0.7, 1.3, 0.7], opacity: [0.5, 1, 0.5], rotate: [0, 20, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, delay: sp.d, ease: 'easeInOut' }}
        >
          {'✦'}
        </motion.div>
      ))}
    </div>
  )
}
