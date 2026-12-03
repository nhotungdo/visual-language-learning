import { Shield, Flame, Swords } from 'lucide-react'
import type { Attack } from './types'
import type { CSSProperties } from 'react'
import { useId } from 'react'
import { useCharacters } from './CharacterContext'
import { getCharacter } from './characterData'
import NewCharacterArt from './NewCharacterArt'

export function CharacterArt({ side: playerSide, id = 'art', characterId }: { side: 0 | 1; id?: string; characterId?: string }) {
  const { selected } = useCharacters()
  const uniqueId = useId().replace(/:/g, '')
  const character = getCharacter(characterId ?? selected[playerSide])
  if (character.kind !== 'knight' && character.kind !== 'wolf') return <NewCharacterArt character={character}/>
  const side = character.kind === 'knight' ? 0 : 1
  const p = `${id}-${side}-${uniqueId}`
  const color = side === 0 ? '#4be5ff' : '#bc6aff'
  return <svg viewBox="0 0 460 600" fill="none" aria-label={side === 0 ? 'Hiệp sĩ bóng tối với giáp và thanh kiếm xanh' : 'Kiếm sĩ hắc lang với linh thú tím'} role="img">
    <defs>
      <linearGradient id={`${p}-armor`} x1="100" y1="120" x2="360" y2="520" gradientUnits="userSpaceOnUse"><stop stopColor={side === 0 ? '#25485e' : '#39264f'}/><stop offset=".48" stopColor="#0a1422"/><stop offset="1" stopColor="#152438"/></linearGradient>
      <linearGradient id={`${p}-cape`} x1="80" y1="200" x2="340" y2="600" gradientUnits="userSpaceOnUse"><stop stopColor={side === 0 ? '#142c47' : '#3a1752'}/><stop offset="1" stopColor="#060a14"/></linearGradient>
      <linearGradient id={`${p}-blade`}><stop stopColor={color}/><stop offset=".5" stopColor="#ecfcff"/><stop offset="1" stopColor={color}/></linearGradient>
      <radialGradient id={`${p}-aura`}><stop stopColor={color} stopOpacity=".32"/><stop offset="1" stopColor={color} stopOpacity="0"/></radialGradient>
      <filter id={`${p}-glow`} x="-100%" y="-100%" width="300%" height="300%"><feGaussianBlur stdDeviation="4"/></filter>
      <filter id={`${p}-small`} x="-50%" y="-50%" width="200%" height="200%"><feGaussianBlur stdDeviation="1.5"/></filter>
    </defs>
    <ellipse cx="235" cy="325" rx="225" ry="260" fill={`url(#${p}-aura)`}/>
    <g opacity=".35" stroke={color}><ellipse cx="225" cy="542" rx="190" ry="34"/><ellipse cx="225" cy="542" rx="165" ry="23"/><path d="M42 534L225 505 412 534M100 563L225 515 350 563"/></g>
    {side === 0 ? <>
      <path d="M194 174C120 155 100 237 71 292L24 512 128 478 84 571 218 531 358 568 335 475 427 522 372 276 301 170Z" fill={`url(#${p}-cape)`} stroke="#26445c"/>
      <path d="M150 222L98 384 86 499 143 451M312 227L359 393 386 486 325 455M168 287L127 507M288 287L330 518" stroke="#365574" strokeOpacity=".5" strokeWidth="2"/>
      <path d="M200 165L172 140 153 69 186 94 200 55 224 14 233 73 261 61 286 21 282 108 310 71 298 142 268 177Z" fill={`url(#${p}-armor)`} stroke="#3b637c" strokeWidth="2"/>
      <path d="M222 18L225 99 204 122 219 163 237 178 250 155 246 121 278 104 284 29 254 107 231 113Z" fill="#1d3548"/>
      <path d="M177 119L214 134 226 153 234 133 279 111 263 144 239 160 228 169 215 154 191 145Z" fill="#050b14"/>
      <path d="M183 121L213 136 221 145M273 116L242 134 235 147" stroke={color} strokeWidth="5" filter={`url(#${p}-glow)`}/>
      <path d="M183 121L213 136 221 145M273 116L242 134 235 147" stroke="#b8faff" strokeWidth="2.5"/>
      <path d="M201 167L181 184 227 219 272 180 260 165 231 183Z" fill="#21394c" stroke="#547589"/>
      <path d="M181 182L139 183 113 224 126 268 163 279 182 351 276 351 298 279 338 261 347 222 306 181 273 182 228 217Z" fill={`url(#${p}-armor)`} stroke="#385d78" strokeWidth="2"/>
      <path d="M142 178L109 151 117 186 78 195 104 219 92 245 145 255 176 222 174 193Z" fill="#102131" stroke="#476579"/>
      <path d="M295 185L334 154 330 189 375 199 349 222 363 246 308 259 278 221 279 198Z" fill="#152332" stroke="#476579"/>
      <path d="M173 227L211 246 227 235 244 247 282 228 265 281 231 303 191 283Z" fill="#16364a" stroke="#2f6680"/>
      <path d="M179 232L210 250 229 240 246 250 279 234 267 257 231 279 194 259Z" fill={color} opacity=".8" filter={`url(#${p}-glow)`}/>
      <path d="M181 233L210 252 229 244 246 252 276 236M195 267L231 290 264 267" stroke="#a9f7ff" strokeWidth="3"/>
      <path d="M105 244L80 310 95 343 128 330 145 268M325 265L347 330 375 343 387 307 353 245" fill={`url(#${p}-armor)`} stroke="#3f6178" strokeWidth="2"/>
      <path d="M86 309L67 356 82 391 113 388 130 341 103 327M348 336L344 377 372 398 397 371 381 326" fill="#132b40" stroke="#436784"/>
      <path d="M80 341L104 352 96 373M358 350L382 360" stroke={color} strokeWidth="2"/>
      <path d="M181 299L230 320 278 298 273 352 231 373 182 353Z" fill="#13283c" stroke="#3f5c73"/>
      <path d="M188 315L230 335 271 315M185 334L230 355 275 332" stroke="#54738b" strokeWidth="2"/>
      <path d="M178 355L229 369 279 352 308 423 271 435 230 394 190 436 148 418Z" fill={`url(#${p}-armor)`} stroke="#39556d"/>
      <path d="M177 422L210 413 215 475 194 512 171 505 158 463ZM252 412L284 425 301 464 288 508 262 513 246 477Z" fill="#101e30" stroke="#3a5974" strokeWidth="2"/>
      <path d="M171 488L200 492 196 536 209 557 154 560 154 542ZM268 491L292 486 306 542 316 558 261 559 265 535Z" fill="#142c40" stroke="#44657e"/>
      <path d="M170 509L188 517M278 513L292 505" stroke={color} strokeWidth="2"/>
      <g transform="rotate(-23 91 375)"><path d="M83 375L83 185 91 133 99 185 99 375Z" fill={`url(#${p}-blade)`}/><path d="M88 364L88 163" stroke="white" strokeWidth="2"/><path d="M61 379L121 379 112 390 71 390Z" fill="#8d9bab" stroke={color}/><path d="M85 389H97V432H85Z" fill="#0b1829" stroke="#53718a"/><path d="M84 434L91 445 99 434Z" fill={color}/></g>
      <path d="M207 67Q182 0 245 7Q315 19 351 3Q308 40 253 24Q220 21 207 67Z" fill="#1a7b9f" opacity=".6"/>
    </> : <>
      <g opacity=".67">
        <path d="M222 249L142 225 101 172 46 142 21 88 81 107 93 51 141 99 194 84 222 33 248 97 299 86 348 51 352 117 415 95 393 148 431 180 389 217 391 274 340 251 315 308 282 267Z" fill="#1b0f31" stroke="#8246a4" strokeWidth="2"/>
        <path d="M94 128L136 141 173 129 215 171 251 132 300 144 344 123 325 182 290 203 254 250 220 264 184 242 150 196 110 178Z" fill="#291843"/>
        <path d="M106 142L149 157 166 178 132 173ZM326 140L284 157 269 179 306 170Z" fill="#e1b5ff" filter={`url(#${p}-glow)`}/>
        <path d="M106 142L149 157 166 178 132 173ZM326 140L284 157 269 179 306 170Z" fill="#d6a0ff"/>
        <path d="M190 214L216 200 244 215 219 237Z" fill="#080a15"/><path d="M177 234L216 252 256 230 244 263 216 279 186 264Z" fill="#080a15" stroke="#81509f"/>
        <path d="M184 241L195 261 199 246M237 246L239 260 250 239" fill="#c09ed4"/>
        <path d="M89 103L70 127 43 122M344 95L375 132 398 122M120 198L100 230 145 222M309 199L341 227 317 243" stroke="#9b55c3" strokeWidth="3"/>
      </g>
      <path d="M179 251L142 270 111 352 73 451 113 447 66 544 194 514 245 557 345 533 384 566 363 459 392 472 344 320 287 252Z" fill={`url(#${p}-cape)`} stroke="#4a3260" strokeWidth="2"/>
      <path d="M147 302L121 425 100 496 155 457M303 303L341 443 354 502 307 460" stroke="#73428b" strokeOpacity=".5" strokeWidth="2"/>
      <path d="M207 247L200 223 246 215 261 253 239 284Z" fill="#b9a6bf"/><path d="M207 233L234 252 251 237 255 254 235 268 209 251" fill="#75617e"/>
      <path d="M186 173L181 207 201 242 230 255 256 236 274 198 258 160 210 150Z" fill="#c2b4ce" stroke="#725b83"/>
      <path d="M186 196L204 212 222 211M235 208L252 201 265 191" stroke="#2d203f" strokeWidth="3"/>
      <path d="M196 207L211 211M242 207L254 201" stroke={color} strokeWidth="3"/><path d="M230 208L225 224 233 225M218 238L235 235" stroke="#685773" strokeWidth="2"/>
      <path d="M174 198L164 176 177 162 165 153 189 142 181 131 209 134 219 115 235 133 261 125 260 143 288 149 277 164 286 184 272 217 263 193 255 175 239 195 242 164 222 191 222 164 202 196 205 169 183 204 188 177Z" fill="#090c19" stroke="#3d2b51" strokeWidth="2"/>
      <path d="M183 158L217 143 202 166M229 140L252 147 240 159M258 148L269 170" stroke="#49315f" strokeWidth="2"/>
      <path d="M186 252L213 263 234 282 253 264 272 247 300 271 282 321 282 393 233 416 180 396 171 314 148 282Z" fill={`url(#${p}-armor)`} stroke="#65437d" strokeWidth="2"/>
      <path d="M183 247L166 270 202 313 219 294 232 284 208 275ZM267 246L287 263 256 313 239 293 234 283 254 269Z" fill="#0a1120" stroke="#67467d"/>
      <path d="M230 297L230 391M184 329L216 340M244 340L279 326M186 365L217 374M246 373L278 361" stroke="#5c406f" strokeWidth="2"/>
      <path d="M158 272L135 286 110 350 130 371 152 360 183 302M290 271L316 283 345 347 329 367 308 356 273 301" fill="#101a2b" stroke="#5b3e74" strokeWidth="2"/>
      <path d="M112 349L91 399 110 419 136 402 153 363M311 356L329 409 353 416 368 391 344 346" fill="#172136" stroke="#68468b"/>
      <path d="M97 394L117 399 121 420 99 430 88 415M330 400L350 398 364 419 346 431 330 419" fill="#b5a1bd" stroke="#6d567d"/>
      <path d="M180 391L232 405 282 389 285 412 234 431 179 413Z" fill="#0b1223" stroke="#72528a"/><path d="M225 400L243 401 247 422 224 426Z" fill="#7e5d99"/>
      <path d="M182 419L225 430 218 491 196 538 168 535 160 484ZM243 431L282 418 301 484 289 537 259 542 245 490Z" fill="#0e1628" stroke="#4e365f" strokeWidth="2"/>
      <path d="M169 524L197 528 198 554 211 572 151 574 156 553ZM262 531L290 526 301 553 312 572 254 573 256 553Z" fill="#141c2c" stroke="#62437b"/>
      <g transform="rotate(-48 344 417)"><path d="M338 406L338 183 345 133 352 183 352 406Z" fill={`url(#${p}-blade)`}/><path d="M345 162V403" stroke="white" strokeWidth="2"/><path d="M318 406H372L367 416H321Z" fill="#9468b4"/><path d="M339 416H351V458H339Z" fill="#121323" stroke="#9468b4"/><path d="M339 460L345 468 352 460Z" fill={color}/></g>
    </>}
    <g fill={color} opacity=".8">{Array.from({ length: 18 }, (_, i) => <path key={i} d={`M${25 + (i * 67) % 410} ${70 + (i * 113) % 470}l3 -9 1 12 -3 6Z`} opacity={.2 + (i % 4) * .2}/>)}</g>
  </svg>
}

export default function CharacterStage({ images, attack, compact = false }: { images: [string, string]; attack?: Attack | null; compact?: boolean }) {
  const { selected, openPicker } = useCharacters()
  const fighters = selected.map(getCharacter)
  return <div style={{ '--fighter-one': fighters[0].color, '--fighter-two': fighters[1].color } as CSSProperties} className={`character-stage ${compact ? 'compact-stage' : ''} ${attack ? `impact impact-${attack.side}` : ''}`}>
    <div className="stage-grid"/><div className="aura aura-blue"/><div className="aura aura-purple"/>
    <div className="stage-orbit orbit-one"/><div className="stage-orbit orbit-two"/>
    <div className="stage-caption"><span className="live-dot"/> ĐẤU TRƯỜNG BÓNG TỐI <span className="caption-line"/> MÙA 01</div>
    <div className={`fighter fighter-blue ${attack?.side === 0 ? 'attacking' : attack ? 'hurt' : ''}`} key={`blue-${attack?.id ?? 0}`}>
      {images[0] ? <img src={images[0]} alt="Nhân vật người chơi 1"/> : <CharacterArt side={0} id={compact ? 'battle' : 'lobby'}/>}
    </div>
    <div className={`fighter fighter-purple ${attack?.side === 1 ? 'attacking' : attack ? 'hurt' : ''}`} key={`purple-${attack?.id ?? 0}`}>
      {images[1] ? <img src={images[1]} alt="Nhân vật đối thủ"/> : <CharacterArt side={1} id={compact ? 'battle' : 'lobby'}/>}
    </div>
    <svg className="rift" viewBox="0 0 80 600" preserveAspectRatio="none"><path d="M54 0L35 80 47 113 24 190 39 218 22 290 40 320 17 403 31 435 10 520 21 550 7 600"/></svg>
    <div className="versus"><span>VS</span><small>TRI THỨC LÀ SỨC MẠNH</small></div>
    {([0, 1] as const).map(side => <button key={side} disabled={compact} aria-label={`Đổi nhân vật người chơi ${side + 1}`} onClick={() => openPicker(side)} className={`fighter-label label-${side === 0 ? 'blue' : 'purple'}`}><span className="class-icon">{side === 0 ? <Shield size={18}/> : <Flame size={18}/>}</span><div><small>{side === 0 ? 'NGƯỜI CHƠI 01' : 'ĐỐI THỦ'}{!compact && ' · ĐỔI NHÂN VẬT'}</small><strong>{fighters[side].name}</strong><span><i/> HỆ {fighters[side].element.toUpperCase()} <b>•</b> {fighters[side].weapon.toUpperCase()}</span></div><span className="rank">S</span></button>)}
    {attack && <div key={attack.id} style={{ '--attack-color': fighters[attack.side].color } as CSSProperties} className={`attack-fx fx-${attack.side} ${attack.ultimate ? 'ultimate-fx' : ''}`}><div className="energy-slash"/><div className="energy-slash second-slash"/><span className="damage-number">{attack.ultimate && 'CHÍ MẠNG '}−{attack.damage}</span>{attack.ultimate && <div className="ultimate-title"><Swords/> {fighters[attack.side].skill.toUpperCase()}</div>}</div>}
    <div className="stage-bottom-fade"/>
  </div>
}
