export type ChibiId =
  | 'knight'
  | 'warrior'
  | 'assassin'
  | 'mage'
  | 'archer'
  | 'paladin'
  | 'frostmage'
  | 'pyromancer'
  | 'lancer'
  | 'pirate'
  | 'necromancer'
  | 'monk'
  | 'gunslinger'
  | 'druid'

export type ChibiPose = 'idle' | 'dash' | 'attack' | 'cast' | 'hit' | 'ko' | 'victory'
export type ProjectileKind = 'fire' | 'ice' | 'arcane' | 'arrow' | 'bullet' | 'leaf'

export interface ChibiCharacter {
  id: ChibiId
  name: string
  role: string
  weapon: string
  style: 'melee' | 'ranged'
  accent: string
  slashColor?: string
  projectile?: ProjectileKind
  skillName: string
  description: string
}

export const CHIBI_ROSTER: ChibiCharacter[] = [
  {
    id: 'knight',
    name: 'Kỵ sĩ',
    role: 'Cận chiến · Cân bằng',
    weapon: 'Trường kiếm',
    style: 'melee',
    accent: '#dc2626',
    slashColor: '#ffffff',
    skillName: 'Kiếm Quang Trảm',
    description: 'Áo giáp bạc & áo choàng đỏ. Xung phong chém kiếm sắc bén.',
  },
  {
    id: 'warrior',
    name: 'Chiến binh rìu',
    role: 'Cận chiến · Sức mạnh',
    weapon: 'Chiến phủ',
    style: 'melee',
    accent: '#d97706',
    slashColor: '#fde68a',
    skillName: 'Liệt Địa Phủ',
    description: 'Chiến binh rìu hạng nặng. Mỗi nhát bổ gây chấn động mạnh.',
  },
  {
    id: 'assassin',
    name: 'Sát thủ',
    role: 'Cận chiến · Tốc độ',
    weapon: 'Song đoản đao',
    style: 'melee',
    accent: '#15803d',
    slashColor: '#6ee7b7',
    skillName: 'Ảnh Kiếm Song Trảm',
    description: 'Áo choàng xanh ẩn mình. Lướt nhanh tung đòn chém kép chí mạng.',
  },
  {
    id: 'mage',
    name: 'Pháp sư',
    role: 'Tầm xa · Phép thuật',
    weapon: 'Ngọc nguyên tố',
    style: 'ranged',
    accent: '#7c3aed',
    projectile: 'arcane',
    skillName: 'Hỏa Cầu Nguyên Tố',
    description: 'Triệu hồi cầu lửa, băng giá và năng lượng từ xa tấn công đối thủ.',
  },
  // === 10 nhân vật mới ===
  {
    id: 'archer',
    name: 'Cung thủ',
    role: 'Tầm xa · Chính xác',
    weapon: 'Trường cung',
    style: 'ranged',
    accent: '#16a34a',
    projectile: 'arrow',
    skillName: 'Xuyên Tâm Tiễn',
    description: 'Thợ săn rừng xanh thiện xạ. Bắn mũi tên ánh sáng xuyên giáp từ xa.',
  },
  {
    id: 'paladin',
    name: 'Thánh kỵ sĩ',
    role: 'Cận chiến · Hộ vệ',
    weapon: 'Thánh chùy & Khiên',
    style: 'melee',
    accent: '#ca8a04',
    slashColor: '#fef08a',
    skillName: 'Thánh Quang Phán Quyết',
    description: 'Giáp vàng rực rỡ và khiên thánh. Giáng búa ánh sáng cực uy lực.',
  },
  {
    id: 'frostmage',
    name: 'Băng pháp sư',
    role: 'Tầm xa · Băng giá',
    weapon: 'Trượng băng tinh',
    style: 'ranged',
    accent: '#0284c7',
    projectile: 'ice',
    skillName: 'Hàn Băng Bạo Kích',
    description: 'Triệu hồi mảnh băng sắc lạnh đóng băng mọi đối thủ trên sân đấu.',
  },
  {
    id: 'pyromancer',
    name: 'Hỏa sư',
    role: 'Tầm xa · Bùng nổ',
    weapon: 'Cầu lửa cổ đại',
    style: 'ranged',
    accent: '#ea580c',
    projectile: 'fire',
    skillName: 'Viêm Long Bộc Phá',
    description: 'Bậc thầy ngọn lửa với vương miện rực cháy, phóng cầu lửa thiêu đốt.',
  },
  {
    id: 'lancer',
    name: 'Thương thủ',
    role: 'Cận chiến · Đột kích',
    weapon: 'Long thương',
    style: 'melee',
    accent: '#2563eb',
    slashColor: '#93c5fd',
    skillName: 'Phá Vân Nhất Thương',
    description: 'Kỵ binh hoàng gia cầm trường thương xanh lam lao tới đâm xuyên.',
  },
  {
    id: 'pirate',
    name: 'Hải tặc',
    role: 'Cận chiến · Liều lĩnh',
    weapon: 'Đoản đao cong',
    style: 'melee',
    accent: '#991b1b',
    slashColor: '#fca5a5',
    skillName: 'Hải Vương Loạn Trảm',
    description: 'Thuyền trưởng mũ tam giác gan dạ, vung đao cong chém xoáy dữ dội.',
  },
  {
    id: 'necromancer',
    name: 'Hắc pháp sư',
    role: 'Tầm xa · Bí thuật',
    weapon: 'Trượng linh hồn',
    style: 'ranged',
    accent: '#6b21a8',
    projectile: 'arcane',
    skillName: 'Ám Ảnh Hồn Cầu',
    description: 'Pháp sư bóng đêm điều khiển năng lượng huyền bí màu tím ngọc.',
  },
  {
    id: 'monk',
    name: 'Võ sư',
    role: 'Cận chiến · Liên kích',
    weapon: 'Thiết quyền',
    style: 'melee',
    accent: '#b45309',
    slashColor: '#fdba74',
    skillName: 'Kim Cang Liên Quyền',
    description: 'Bậc thầy quyền thuật vận nội công tung cú đấm vàng rực chớp nhoáng.',
  },
  {
    id: 'gunslinger',
    name: 'Xạ thủ',
    role: 'Tầm xa · Tốc xạ',
    weapon: 'Súng năng lượng',
    style: 'ranged',
    accent: '#92400e',
    projectile: 'bullet',
    skillName: 'Bách Phát Bách Trúng',
    description: 'Cao bồi miền Tây mũ rộng vành, khai hỏa đạn năng lượng siêu tốc.',
  },
  {
    id: 'druid',
    name: 'Tinh linh sư',
    role: 'Tầm xa · Thiên nhiên',
    weapon: 'Trượng cổ thụ',
    style: 'ranged',
    accent: '#059669',
    projectile: 'leaf',
    skillName: 'Lôi Diệp Cuồng Phong',
    description: 'Người bảo hộ rừng xanh mang vương miện nhánh cây, gọi bão lá tấn công.',
  },
]

export function getChibi(id: string): ChibiCharacter {
  return CHIBI_ROSTER.find((c) => c.id === id) ?? CHIBI_ROSTER[0]
}

interface ChibiSpriteProps {
  id: ChibiId
  pose?: ChibiPose
  flip?: boolean
  size?: number
  className?: string
}

function Eyes({ isKo, x1 = 56, x2 = 70, y = 48, fill = '#1c1917', glow = '#fff' }: {
  isKo: boolean
  x1?: number
  x2?: number
  y?: number
  fill?: string
  glow?: string
}) {
  if (isKo) {
    return (
      <g stroke="#1c1917" strokeWidth="2.3" strokeLinecap="round">
        <path d={`M${x1 - 3} ${y - 3} L${x1 + 3} ${y + 3} M${x1 + 3} ${y - 3} L${x1 - 3} ${y + 3}`} />
        <path d={`M${x2 - 3} ${y - 3} L${x2 + 3} ${y + 3} M${x2 + 3} ${y - 3} L${x2 - 3} ${y + 3}`} />
      </g>
    )
  }
  return (
    <g>
      <circle cx={x1} cy={y} r="3" fill={fill} />
      <circle cx={x2} cy={y} r="3" fill={fill} />
      <circle cx={x1 + 1} cy={y - 1.1} r="1" fill={glow} />
      <circle cx={x2 + 1} cy={y - 1.1} r="1" fill={glow} />
    </g>
  )
}

/**
 * Crisp cartoon 2D chibi RPG sprite with dark ink outlines matching the video style.
 * Facing RIGHT by default; pass flip={true} for right-side opponent facing LEFT.
 */
export function ChibiSprite({ id, pose = 'idle', flip = false, size = 132, className = '' }: ChibiSpriteProps) {
  const isAttack = pose === 'attack' || pose === 'cast'
  const isDash = pose === 'dash'
  const isHit = pose === 'hit'
  const isKo = pose === 'ko'
  const isVictory = pose === 'victory'
  const ink = '#1c1917'

  return (
    <span
      className={`chibi-wrap ${className}`}
      style={{
        display: 'inline-block',
        transform: flip ? 'scaleX(-1)' : undefined,
        lineHeight: 0,
      }}
    >
      <svg
        viewBox="0 0 120 120"
        width={size}
        height={size}
        className={`chibi-svg pose-${pose}`}
        style={{ overflow: 'visible' }}
        aria-label={getChibi(id).name}
      >
        {/* Ground contact shadow */}
        <ellipse
          cx={isKo ? 60 : 58}
          cy={108}
          rx={isKo ? 38 : 24}
          ry={6}
          fill="rgba(28, 25, 23, 0.22)"
        />

        <g
          transform={
            isKo
              ? 'translate(62, 92) rotate(-84) translate(-58, -82)'
              : isDash
                ? 'translate(4, 2) skewX(-8)'
                : isHit
                  ? 'translate(-7, 2) rotate(-7 60 90)'
                  : isVictory
                    ? 'translate(0, -6)'
                    : undefined
          }
          style={isHit ? { filter: 'brightness(2.2) contrast(0.7)' } : undefined}
        >
          {/* 1. KNIGHT */}
          {id === 'knight' && (
            <g>
              <path
                d={isDash || isAttack ? 'M38 62 Q16 74 12 96 L36 96 L46 72 Z' : 'M42 62 Q26 76 24 98 L44 98 L50 72 Z'}
                fill="#dc2626" stroke={ink} strokeWidth="2.6" strokeLinejoin="round"
              />
              <ellipse cx="48" cy="100" rx="8" ry="5.5" fill="#64748b" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="8" ry="5.5" fill="#64748b" stroke={ink} strokeWidth="2.5" />
              <rect x="41" y="64" width="34" height="33" rx="9" fill="#94a3b8" stroke={ink} strokeWidth="2.6" />
              <path d="M46 70 H70 L66 84 H50 Z" fill="#cbd5e1" stroke={ink} strokeWidth="2" />
              <rect x="41" y="84" width="34" height="6" fill="#475569" stroke={ink} strokeWidth="2" />
              <rect x="55" y="83" width="8" height="8" rx="1.5" fill="#f59e0b" stroke={ink} strokeWidth="1.8" />
              <circle cx="40" cy="80" r="6" fill="#94a3b8" stroke={ink} strokeWidth="2.4" />
              <circle cx="58" cy="42" r="24" fill="#cbd5e1" stroke={ink} strokeWidth="2.8" />
              <path d="M35 42 A23 23 0 0 0 58 65 L58 19 A23 23 0 0 0 35 42 Z" fill="#94a3b8" opacity="0.55" />
              <path d="M48 18 Q56 6 68 13 Q60 18 58 21 Z" fill="#dc2626" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
              <rect x="50" y="34" width="29" height="19" rx="6" fill="#64748b" stroke={ink} strokeWidth="2.4" />
              <rect x="55" y="39" width="21" height="8" rx="3" fill="#1e293b" />
              <Eyes isKo={isKo} x1={62} x2={71} y={43} fill="#f8fafc" glow="#ffffff" />
              <g transform={isAttack ? 'rotate(42 74 74) translate(8, -10)' : isVictory ? 'rotate(-55 74 74)' : 'rotate(-16 74 74)'}>
                <path d="M84 68 L113 42 L117 45 L91 74 Z" fill="#e2e8f0" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
                <line x1="89" y1="68" x2="110" y2="49" stroke="#ffffff" strokeWidth="2" />
                <path d="M78 64 L92 78" stroke="#f59e0b" strokeWidth="5.5" strokeLinecap="round" />
                <line x1="75" y1="77" x2="84" y2="70" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="75" cy="76" r="6.5" fill="#cbd5e1" stroke={ink} strokeWidth="2.5" />
              </g>
            </g>
          )}

          {/* 2. WARRIOR */}
          {id === 'warrior' && (
            <g>
              <ellipse cx="47" cy="100" rx="8.5" ry="5.5" fill="#44403c" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="68" cy="100" rx="8.5" ry="5.5" fill="#44403c" stroke={ink} strokeWidth="2.5" />
              <rect x="40" y="64" width="35" height="33" rx="9" fill="#57534e" stroke={ink} strokeWidth="2.6" />
              <path d="M43 66 L73 86" stroke="#92400e" strokeWidth="6" strokeLinecap="round" />
              <rect x="40" y="84" width="35" height="6" fill="#78350f" stroke={ink} strokeWidth="2" />
              <rect x="54" y="83" width="8" height="8" rx="1.5" fill="#eab308" stroke={ink} strokeWidth="1.8" />
              <circle cx="39" cy="80" r="6" fill="#fed7aa" stroke={ink} strokeWidth="2.4" />
              <circle cx="58" cy="43" r="23" fill="#fed7aa" stroke={ink} strokeWidth="2.8" />
              <ellipse cx="52" cy="51" rx="3.5" ry="2" fill="#fca5a5" opacity="0.65" />
              <ellipse cx="73" cy="51" rx="3.5" ry="2" fill="#fca5a5" opacity="0.65" />
              <path d="M34 45 C32 23 50 13 68 18 C80 21 84 32 82 43 L76 34 L71 41 L64 31 L56 39 L48 33 L42 44 Z" fill="#5c3a21" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M36 35 Q58 29 80 35" stroke="#b91c1c" strokeWidth="4.5" fill="none" strokeLinecap="round" />
              <Eyes isKo={isKo} x1={57} x2={71} y={46} />
              {!isKo && (
                <g stroke={ink} strokeWidth="2" strokeLinecap="round" fill="none">
                  <path d="M53 41 L61 43 M75 41 L67 43" />
                  <path d="M61 54 Q64 56 68 54" />
                </g>
              )}
              <g transform={isAttack ? 'rotate(54 74 74) translate(10, -14)' : isVictory ? 'rotate(-50 74 74)' : 'rotate(-10 74 74)'}>
                <line x1="72" y1="86" x2="104" y2="38" stroke="#78350f" strokeWidth="5.5" strokeLinecap="round" />
                <path d="M92 47 C104 38 114 44 114 57 C106 64 96 62 88 55 Z" fill="#94a3b8" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
                <circle cx="78" cy="76" r="6.5" fill="#fed7aa" stroke={ink} strokeWidth="2.5" />
              </g>
            </g>
          )}

          {/* 3. ASSASSIN */}
          {id === 'assassin' && (
            <g>
              <path d={isDash || isAttack ? 'M42 64 Q14 66 8 78 Q22 82 40 74 Z' : 'M44 64 Q24 72 20 84 Q32 84 44 74 Z'} fill="#b91c1c" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
              <ellipse cx="48" cy="100" rx="7.5" ry="5" fill="#292524" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="7.5" ry="5" fill="#292524" stroke={ink} strokeWidth="2.5" />
              <path d="M40 66 Q58 60 76 66 L80 96 Q58 100 36 96 Z" fill="#15803d" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <rect x="41" y="83" width="34" height="5" fill="#78350f" stroke={ink} strokeWidth="2" />
              <path d="M32 45 C32 22 50 14 64 16 C78 18 85 32 83 50 C81 62 72 67 58 67 C42 67 32 58 32 45 Z" fill="#166534" stroke={ink} strokeWidth="2.8" strokeLinejoin="round" />
              <ellipse cx="64" cy="46" rx="15" ry="15" fill="#fed7aa" stroke={ink} strokeWidth="2.4" />
              <path d="M49 48 Q64 53 79 48 C79 58 72 62 64 62 C55 62 49 57 49 48 Z" fill="#292524" stroke={ink} strokeWidth="2.2" />
              <Eyes isKo={isKo} x1={59} x2={71} y={43} glow="#bbf7d0" />
              <g transform={isAttack ? 'rotate(-35 38 78)' : 'rotate(15 38 78)'}>
                <path d="M38 78 L20 68 L26 82 Z" fill="#e2e8f0" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
                <circle cx="39" cy="79" r="5.5" fill="#292524" stroke={ink} strokeWidth="2.2" />
              </g>
              <g transform={isAttack ? 'rotate(38 76 76) translate(10, -8)' : isVictory ? 'rotate(-45 76 76)' : 'rotate(-6 76 76)'}>
                <path d="M80 74 L109 64 L96 80 Z" fill="#e2e8f0" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
                <circle cx="77" cy="76" r="6" fill="#292524" stroke={ink} strokeWidth="2.4" />
              </g>
            </g>
          )}

          {/* 4. MAGE */}
          {id === 'mage' && (
            <g>
              <ellipse cx="48" cy="100" rx="7.5" ry="5" fill="#4c1d95" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="7.5" ry="5" fill="#4c1d95" stroke={ink} strokeWidth="2.5" />
              <path d="M40 65 L76 65 L82 97 Q58 102 34 97 Z" fill="#6d28d9" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M52 65 L58 98 L64 65" fill="#8b5cf6" stroke={ink} strokeWidth="2" />
              <path d="M42 66 Q58 75 74 66" fill="#f59e0b" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
              <circle cx="58" cy="48" r="20" fill="#fed7aa" stroke={ink} strokeWidth="2.7" />
              <path d="M39 45 Q46 33 58 35 Q70 33 77 45 L72 40 L63 44 L54 39 L45 45 Z" fill="#3b0764" stroke={ink} strokeWidth="2.2" />
              <Eyes isKo={isKo} x1={56} x2={70} y={50} />
              {!isKo && <path d="M60 57 Q63 60 66 57" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />}
              <ellipse cx="58" cy="34" rx="31" ry="7.5" fill="#5b21b6" stroke={ink} strokeWidth="2.6" />
              <path d="M36 33 L55 5 Q62 12 74 16 L77 33 Z" fill="#6d28d9" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M39 30 Q58 35 76 30" stroke="#f59e0b" strokeWidth="4.5" fill="none" />
              <rect x="57" y="27" width="8" height="7" rx="1.5" fill="#fde047" stroke={ink} strokeWidth="1.8" />
              <g transform={isAttack ? 'translate(10, -8) scale(1.15)' : isVictory ? 'translate(4, -14)' : undefined}>
                <line x1="78" y1="92" x2="86" y2="62" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
                <circle cx="80" cy="79" r="5.5" fill="#fed7aa" stroke={ink} strokeWidth="2.3" />
                <circle cx="89" cy="57" r={isAttack ? 12 : 9.5} fill={isAttack ? '#fb923c' : '#34d399'} stroke={ink} strokeWidth="2.4" />
                <circle cx="86" cy="54" r="3" fill="#ffffff" opacity="0.85" />
              </g>
            </g>
          )}

          {/* 5. ARCHER — Cung thủ */}
          {id === 'archer' && (
            <g>
              {/* Quiver on back */}
              <rect x="30" y="56" width="11" height="26" rx="3" fill="#78350f" stroke={ink} strokeWidth="2.3" transform="rotate(-14 35 68)" />
              <path d="M27 52 L31 44 M32 52 L37 45" stroke="#fef08a" strokeWidth="2.5" strokeLinecap="round" />
              <ellipse cx="48" cy="100" rx="7.5" ry="5" fill="#78350f" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="7.5" ry="5" fill="#78350f" stroke={ink} strokeWidth="2.5" />
              <rect x="41" y="65" width="34" height="32" rx="9" fill="#16a34a" stroke={ink} strokeWidth="2.6" />
              <path d="M44 67 L72 86" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
              <rect x="41" y="83" width="34" height="5" fill="#78350f" stroke={ink} strokeWidth="2" />
              <circle cx="58" cy="45" r="21" fill="#fed7aa" stroke={ink} strokeWidth="2.7" />
              {/* Blonde bangs */}
              <path d="M38 42 Q48 31 60 33 Q73 32 79 44 L72 39 L63 43 L54 38 L44 43 Z" fill="#ca8a04" stroke={ink} strokeWidth="2.2" />
              <Eyes isKo={isKo} x1={57} x2={70} y={48} />
              {!isKo && <path d="M60 55 Q64 58 68 55" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />}
              {/* Ranger feathered cap */}
              <path d="M33 34 Q56 14 82 32 L76 38 Q56 32 36 39 Z" fill="#15803d" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M40 24 Q26 10 20 18 Q30 22 38 29 Z" fill="#ef4444" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
              {/* Wooden Bow & Glowing Arrow */}
              <g transform={isAttack ? 'translate(8, -4)' : isVictory ? 'rotate(-30 78 72)' : undefined}>
                <path d="M84 44 Q108 72 84 100" fill="none" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
                <path d="M84 44 Q108 72 84 100" fill="none" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
                <line x1="84" y1="45" x2={isAttack ? 74 : 84} y2="72" stroke="#f8fafc" strokeWidth="1.8" />
                <line x1={isAttack ? 74 : 84} y1="72" x2="84" y2="99" stroke="#f8fafc" strokeWidth="1.8" />
                <line x1="74" y1="72" x2="112" y2="72" stroke="#fde047" strokeWidth="3.2" strokeLinecap="round" />
                <path d="M107 67 L116 72 L107 77 Z" fill="#4ade80" stroke={ink} strokeWidth="2" />
                <circle cx="80" cy="73" r="5.5" fill="#fed7aa" stroke={ink} strokeWidth="2.3" />
              </g>
            </g>
          )}

          {/* 6. PALADIN — Thánh kỵ sĩ */}
          {id === 'paladin' && (
            <g>
              <path d={isDash || isAttack ? 'M38 62 Q14 72 10 96 L38 96 L46 72 Z' : 'M42 62 Q24 76 22 98 L44 98 L50 72 Z'} fill="#f8fafc" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <ellipse cx="48" cy="100" rx="8" ry="5.5" fill="#eab308" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="8" ry="5.5" fill="#eab308" stroke={ink} strokeWidth="2.5" />
              <rect x="40" y="64" width="36" height="33" rx="9" fill="#fef3c7" stroke={ink} strokeWidth="2.6" />
              <path d="M58 68 V88 M50 76 H66" stroke="#eab308" strokeWidth="4.5" strokeLinecap="round" />
              <circle cx="58" cy="42" r="23" fill="#fde047" stroke={ink} strokeWidth="2.8" />
              {/* Winged side crest */}
              <path d="M35 38 L22 26 L28 41 L20 46 L35 46 Z" fill="#ffffff" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
              {/* Visor opening */}
              <rect x="52" y="34" width="26" height="19" rx="6" fill="#fef3c7" stroke={ink} strokeWidth="2.3" />
              <Eyes isKo={isKo} x1={60} x2={71} y={44} fill="#1e3a8a" glow="#bae6fd" />
              {/* Golden Warhammer */}
              <g transform={isAttack ? 'rotate(52 75 74) translate(10, -12)' : isVictory ? 'rotate(-45 75 74)' : 'rotate(-14 75 74)'}>
                <line x1="76" y1="86" x2="100" y2="42" stroke="#92400e" strokeWidth="5" strokeLinecap="round" />
                <rect x="86" y="32" width="26" height="18" rx="4" fill="#facc15" stroke={ink} strokeWidth="2.6" transform="rotate(28 99 41)" />
                <circle cx="77" cy="76" r="6" fill="#fde047" stroke={ink} strokeWidth="2.4" />
              </g>
              {/* Small radiant shield on back hand */}
              <path d="M30 68 H46 V82 Q38 92 30 82 Z" fill="#facc15" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
            </g>
          )}

          {/* 7. FROST MAGE — Băng pháp sư */}
          {id === 'frostmage' && (
            <g>
              <ellipse cx="48" cy="100" rx="7.5" ry="5" fill="#0369a1" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="7.5" ry="5" fill="#0369a1" stroke={ink} strokeWidth="2.5" />
              <path d="M39 65 L77 65 L83 97 Q58 102 33 97 Z" fill="#0284c7" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M39 66 Q58 76 77 66" fill="#e0f2fe" stroke={ink} strokeWidth="2.3" strokeLinejoin="round" />
              <circle cx="58" cy="46" r="21" fill="#ffedd5" stroke={ink} strokeWidth="2.7" />
              {/* Frosty white-ice hair */}
              <path d="M35 48 C34 22 50 15 68 18 C80 21 83 34 81 47 L74 37 L66 43 L58 34 L49 42 L41 37 Z" fill="#e0f2fe" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
              {/* Ice crystal tiara */}
              <path d="M51 24 L58 10 L65 24 Z" fill="#38bdf8" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
              <Eyes isKo={isKo} x1={56} x2={70} y={49} fill="#0c4a6e" glow="#e0f2fe" />
              {!isKo && <path d="M60 56 Q63 58 66 56" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />}
              {/* Ice Crystal Staff */}
              <g transform={isAttack ? 'translate(10, -8) scale(1.12)' : isVictory ? 'translate(4, -12)' : undefined}>
                <line x1="78" y1="95" x2="88" y2="54" stroke="#bae6fd" strokeWidth="5" strokeLinecap="round" />
                <line x1="78" y1="95" x2="88" y2="54" stroke={ink} strokeWidth="1.8" strokeLinecap="round" />
                <polygon points="89,36 98,50 89,62 80,50" fill="#38bdf8" stroke={ink} strokeWidth="2.4" />
                <circle cx="80" cy="78" r="5.5" fill="#ffedd5" stroke={ink} strokeWidth="2.3" />
              </g>
            </g>
          )}

          {/* 8. PYROMANCER — Hỏa sư */}
          {id === 'pyromancer' && (
            <g>
              <path d="M40 64 Q20 76 18 98 L44 98 L50 72 Z" fill="#ea580c" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
              <ellipse cx="48" cy="100" rx="7.5" ry="5" fill="#7c2d12" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="7.5" ry="5" fill="#7c2d12" stroke={ink} strokeWidth="2.5" />
              <path d="M39 65 L77 65 L82 97 Q58 101 34 97 Z" fill="#991b1b" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M48 96 L53 84 L58 94 L63 83 L68 96 Z" fill="#f97316" stroke={ink} strokeWidth="1.8" />
              <circle cx="58" cy="46" r="21" fill="#fed7aa" stroke={ink} strokeWidth="2.7" />
              {/* Blazing spiky flame hair */}
              <path d="M35 45 L32 28 L44 31 L50 11 L60 25 L71 12 L75 30 L85 26 L80 45 L72 37 L61 42 L51 36 L42 42 Z" fill="#ef4444" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M48 27 L54 16 L60 27 L67 18 L70 29 Z" fill="#fde047" />
              <Eyes isKo={isKo} x1={57} x2={70} y={49} fill="#7c2d12" glow="#fde047" />
              {/* Fireball held in front */}
              <g transform={isAttack ? 'translate(10, -8) scale(1.2)' : isVictory ? 'translate(4, -14)' : undefined}>
                <circle cx="88" cy="64" r="12" fill="#f97316" stroke={ink} strokeWidth="2.5" />
                <circle cx="88" cy="64" r="6.5" fill="#fef08a" />
                <circle cx="77" cy="77" r="5.5" fill="#fed7aa" stroke={ink} strokeWidth="2.3" />
              </g>
            </g>
          )}

          {/* 9. LANCER — Thương thủ */}
          {id === 'lancer' && (
            <g>
              <path d="M40 64 Q22 76 19 96 L43 96 L49 72 Z" fill="#1d4ed8" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
              <ellipse cx="48" cy="100" rx="8" ry="5.5" fill="#1e3a8a" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="8" ry="5.5" fill="#1e3a8a" stroke={ink} strokeWidth="2.5" />
              <rect x="41" y="64" width="34" height="33" rx="9" fill="#3b82f6" stroke={ink} strokeWidth="2.6" />
              <path d="M47 68 H69 L58 86 Z" fill="#dbeafe" stroke={ink} strokeWidth="2" />
              <circle cx="58" cy="43" r="22" fill="#60a5fa" stroke={ink} strokeWidth="2.7" />
              {/* Tall royal plume */}
              <path d="M52 21 Q36 4 24 14 Q36 24 54 24 Z" fill="#fef08a" stroke={ink} strokeWidth="2.3" strokeLinejoin="round" />
              <rect x="52" y="36" width="27" height="17" rx="5" fill="#1e3a8a" stroke={ink} strokeWidth="2.2" />
              <Eyes isKo={isKo} x1={61} x2={71} y={44} fill="#38bdf8" glow="#ffffff" />
              {/* Long Dragon Lance */}
              <g transform={isAttack ? 'translate(14, -4) rotate(8 76 74)' : isVictory ? 'rotate(-38 76 74)' : 'rotate(-8 76 74)'}>
                <line x1="56" y1="84" x2="112" y2="56" stroke="#78350f" strokeWidth="4.5" strokeLinecap="round" />
                <polygon points="102,54 122,50 107,65" fill="#e2e8f0" stroke={ink} strokeWidth="2.4" />
                <path d="M98 61 Q92 71 102 74 Q103 66 105 62 Z" fill="#ef4444" stroke={ink} strokeWidth="1.8" />
                <circle cx="77" cy="74" r="6" fill="#93c5fd" stroke={ink} strokeWidth="2.4" />
              </g>
            </g>
          )}

          {/* 10. PIRATE — Hải tặc */}
          {id === 'pirate' && (
            <g>
              <ellipse cx="48" cy="100" rx="7.5" ry="5.5" fill="#292524" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="7.5" ry="5.5" fill="#292524" stroke={ink} strokeWidth="2.5" />
              <rect x="40" y="65" width="35" height="32" rx="9" fill="#b91c1c" stroke={ink} strokeWidth="2.6" />
              <rect x="52" y="65" width="12" height="32" fill="#fffdf9" stroke={ink} strokeWidth="2" />
              <rect x="40" y="83" width="35" height="6" fill="#1c1917" />
              <rect x="55" y="82" width="7" height="8" rx="1" fill="#facc15" stroke={ink} strokeWidth="1.6" />
              <circle cx="58" cy="47" r="20" fill="#fed7aa" stroke={ink} strokeWidth="2.7" />
              {/* Eyepatch + one fierce eye */}
              <line x1="40" y1="42" x2="77" y2="48" stroke={ink} strokeWidth="2.2" />
              <circle cx="56" cy="47" r="5" fill="#1c1917" />
              {isKo ? (
                <path d="M67 45 L73 51 M73 45 L67 51" stroke={ink} strokeWidth="2.3" strokeLinecap="round" />
              ) : (
                <g>
                  <circle cx="70" cy="48" r="3" fill={ink} />
                  <circle cx="71" cy="47" r="1" fill="#fff" />
                </g>
              )}
              <path d="M58 57 Q64 60 70 56" stroke={ink} strokeWidth="2.1" fill="none" strokeLinecap="round" />
              {/* Pirate Captain Hat */}
              <path d="M26 35 Q58 8 90 35 Q72 40 58 37 Q44 40 26 35 Z" fill="#1c1917" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
              <circle cx="58" cy="26" r="4.5" fill="#fffdf9" />
              {/* Curved Cutlass */}
              <g transform={isAttack ? 'rotate(46 76 76) translate(10, -10)' : isVictory ? 'rotate(-50 76 76)' : 'rotate(-14 76 76)'}>
                <path d="M82 70 Q105 62 115 44 Q102 44 80 65 Z" fill="#e2e8f0" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
                <path d="M76 66 Q86 72 80 80" fill="none" stroke="#facc15" strokeWidth="4" strokeLinecap="round" />
                <circle cx="77" cy="76" r="6" fill="#fed7aa" stroke={ink} strokeWidth="2.4" />
              </g>
            </g>
          )}

          {/* 11. NECROMANCER — Hắc pháp sư */}
          {id === 'necromancer' && (
            <g>
              <ellipse cx="48" cy="100" rx="7.5" ry="5" fill="#1e1b4b" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="7.5" ry="5" fill="#1e1b4b" stroke={ink} strokeWidth="2.5" />
              <path d="M38 65 L78 65 L84 98 Q58 102 32 98 Z" fill="#312e81" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M48 66 L58 84 L68 66" fill="#14b8a6" stroke={ink} strokeWidth="2" />
              {/* Horned Dark Hood */}
              <path d="M38 28 L29 10 L47 22 Z" fill="#cbd5e1" stroke={ink} strokeWidth="2.3" strokeLinejoin="round" />
              <path d="M76 28 L85 10 L67 22 Z" fill="#cbd5e1" stroke={ink} strokeWidth="2.3" strokeLinejoin="round" />
              <path d="M33 46 C33 21 50 15 62 16 C78 18 84 32 82 52 C80 63 70 67 58 67 C43 67 33 58 33 46 Z" fill="#1e1b4b" stroke={ink} strokeWidth="2.8" />
              <ellipse cx="63" cy="47" rx="14" ry="13" fill="#0f172a" />
              <Eyes isKo={isKo} x1={58} x2={69} y={47} fill="#2dd4bf" glow="#ffffff" />
              {/* Soul Staff */}
              <g transform={isAttack ? 'translate(10, -8) scale(1.15)' : isVictory ? 'translate(4, -12)' : undefined}>
                <line x1="78" y1="95" x2="88" y2="54" stroke="#475569" strokeWidth="4.8" strokeLinecap="round" />
                <circle cx="90" cy="48" r="10.5" fill="#a855f7" stroke={ink} strokeWidth="2.4" />
                <circle cx="90" cy="48" r="5" fill="#2dd4bf" />
                <circle cx="80" cy="78" r="5.5" fill="#cbd5e1" stroke={ink} strokeWidth="2.3" />
              </g>
            </g>
          )}

          {/* 12. MONK — Võ sư */}
          {id === 'monk' && (
            <g>
              <ellipse cx="47" cy="100" rx="8" ry="5" fill="#78350f" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="68" cy="100" rx="8" ry="5" fill="#78350f" stroke={ink} strokeWidth="2.5" />
              <rect x="40" y="65" width="35" height="32" rx="9" fill="#f59e0b" stroke={ink} strokeWidth="2.6" />
              <path d="M40 67 L74 86 L74 96 L40 96 Z" fill="#b45309" stroke={ink} strokeWidth="2" />
              <circle cx="50" cy="70" r="3.5" fill="#92400e" stroke={ink} strokeWidth="1.6" />
              <circle cx="57" cy="73" r="3.5" fill="#92400e" stroke={ink} strokeWidth="1.6" />
              <circle cx="64" cy="70" r="3.5" fill="#92400e" stroke={ink} strokeWidth="1.6" />
              <circle cx="58" cy="43" r="22" fill="#fed7aa" stroke={ink} strokeWidth="2.8" />
              <path d="M36 37 Q58 31 80 37" stroke="#dc2626" strokeWidth="5" fill="none" strokeLinecap="round" />
              <Eyes isKo={isKo} x1={57} x2={70} y={47} />
              {!isKo && <path d="M60 55 Q64 58 68 55" stroke={ink} strokeWidth="2.1" fill="none" strokeLinecap="round" />}
              {/* Glowing Chi Fists */}
              <circle cx="38" cy="79" r="7.5" fill="#fde047" stroke={ink} strokeWidth="2.4" />
              <g transform={isAttack ? 'translate(18, -6) scale(1.25)' : isVictory ? 'translate(4, -14)' : undefined}>
                <circle cx="82" cy="75" r="8.5" fill="#facc15" stroke={ink} strokeWidth="2.5" />
                {isAttack && <circle cx="82" cy="75" r="14" fill="none" stroke="#f97316" strokeWidth="2.5" strokeDasharray="5 3" />}
              </g>
            </g>
          )}

          {/* 13. GUNSLINGER — Xạ thủ */}
          {id === 'gunslinger' && (
            <g>
              <path d="M42 64 Q24 72 22 92 L45 92 L50 72 Z" fill="#92400e" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
              <ellipse cx="48" cy="100" rx="8" ry="5" fill="#451a03" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="8" ry="5" fill="#451a03" stroke={ink} strokeWidth="2.5" />
              <rect x="40" y="65" width="35" height="32" rx="9" fill="#78350f" stroke={ink} strokeWidth="2.6" />
              <path d="M43 65 L58 78 L73 65 Z" fill="#dc2626" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
              <circle cx="58" cy="46" r="20" fill="#fed7aa" stroke={ink} strokeWidth="2.7" />
              <Eyes isKo={isKo} x1={57} x2={70} y={48} />
              {!isKo && <path d="M60 56 H68" stroke={ink} strokeWidth="2.2" strokeLinecap="round" />}
              {/* Wide-brim Ranger / Cowboy Hat */}
              <ellipse cx="58" cy="34" rx="32" ry="7" fill="#78350f" stroke={ink} strokeWidth="2.5" />
              <path d="M39 33 L43 16 Q58 21 73 16 L77 33 Z" fill="#92400e" stroke={ink} strokeWidth="2.5" strokeLinejoin="round" />
              <path d="M41 30 Q58 34 75 30" stroke="#f59e0b" strokeWidth="3.5" fill="none" />
              {/* Energy Pistol */}
              <g transform={isAttack ? 'translate(8, -4) rotate(-8 82 74)' : isVictory ? 'rotate(-40 82 74)' : undefined}>
                <rect x="80" y="66" width="26" height="9" rx="2.5" fill="#64748b" stroke={ink} strokeWidth="2.4" />
                <rect x="80" y="74" width="8" height="10" rx="2" fill="#78350f" stroke={ink} strokeWidth="2.2" />
                <circle cx="107" cy="70.5" r={isAttack ? 6 : 3} fill="#fde047" stroke={ink} strokeWidth="1.6" />
                <circle cx="80" cy="77" r="5.5" fill="#fed7aa" stroke={ink} strokeWidth="2.3" />
              </g>
            </g>
          )}

          {/* 14. DRUID — Tinh linh sư */}
          {id === 'druid' && (
            <g>
              <ellipse cx="48" cy="100" rx="7.5" ry="5" fill="#065f46" stroke={ink} strokeWidth="2.5" />
              <ellipse cx="67" cy="100" rx="7.5" ry="5" fill="#065f46" stroke={ink} strokeWidth="2.5" />
              <path d="M39 65 L77 65 L83 97 Q58 102 33 97 Z" fill="#059669" stroke={ink} strokeWidth="2.6" strokeLinejoin="round" />
              <path d="M41 66 Q58 76 75 66" fill="#86efac" stroke={ink} strokeWidth="2.2" strokeLinejoin="round" />
              <circle cx="58" cy="46" r="20" fill="#fed7aa" stroke={ink} strokeWidth="2.7" />
              {/* Woodland hair + antlers / leaf crown */}
              <path d="M37 46 C36 24 50 18 65 20 C78 22 81 35 79 46 L72 37 L63 42 L54 36 L44 42 Z" fill="#047857" stroke={ink} strokeWidth="2.4" strokeLinejoin="round" />
              <path d="M45 24 L37 10 M41 16 L32 16 M71 24 L79 10 M75 16 L84 16" stroke="#78350f" strokeWidth="3.5" strokeLinecap="round" />
              <ellipse cx="58" cy="21" rx="7" ry="4" fill="#4ade80" stroke={ink} strokeWidth="1.8" />
              <Eyes isKo={isKo} x1={56} x2={70} y={49} fill="#064e3b" glow="#bbf7d0" />
              {!isKo && <path d="M60 56 Q63 59 66 56" stroke={ink} strokeWidth="2" fill="none" strokeLinecap="round" />}
              {/* Blooming Nature Staff */}
              <g transform={isAttack ? 'translate(10, -8) scale(1.12)' : isVictory ? 'translate(4, -12)' : undefined}>
                <path d="M78 95 Q84 74 87 52" fill="none" stroke="#78350f" strokeWidth="5" strokeLinecap="round" />
                <circle cx="89" cy="48" r="9.5" fill="#4ade80" stroke={ink} strokeWidth="2.4" />
                <circle cx="89" cy="48" r="4" fill="#fef08a" />
                <circle cx="80" cy="78" r="5.5" fill="#fed7aa" stroke={ink} strokeWidth="2.3" />
              </g>
            </g>
          )}
        </g>
      </svg>
    </span>
  )
}
