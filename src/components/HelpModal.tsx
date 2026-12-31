import { useState } from 'react';
import type { ArtStyleId } from '../data/artStyles';
import { TOWER_DEFS, TOWER_ORDER } from '../data/towers';
import { loc, t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import { spriteManager } from '../renderer/SpriteManager';
import type { TowerType } from '../types/game';

interface HelpModalProps {
  language: Language;
  artStyle: ArtStyleId;
  onChangeLanguage: (lang: Language) => void;
  onClose: () => void;
}

type HelpTab = 'basics' | 'resources' | 'stats' | 'towers' | 'friends';

function HelpTowerIcon({
  styleId,
  type,
  icon,
  alt,
}: {
  styleId: ArtStyleId;
  type: TowerType;
  icon: string;
  alt: string;
}) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const src = spriteManager.getTowerPortraitUrl(styleId, type);
  if (failedSrc === src) {
    return <span className="help-tower-portrait portrait-fallback">{icon}</span>;
  }
  return (
    <img
      src={src}
      alt={alt}
      className="help-tower-portrait"
      loading="lazy"
      decoding="async"
      onError={() => setFailedSrc(src)}
    />
  );
}

export function HelpModal({ language, artStyle, onChangeLanguage, onClose }: HelpModalProps) {
  const [tab, setTab] = useState<HelpTab>('basics');
  const hu = language === 'hu';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card help-card" onClick={(e) => e.stopPropagation()}>
        <div className="dilemma-header" style={{ marginBottom: 8 }}>
          <h2 className="modal-title" style={{ fontSize: '1.45rem', margin: 0 }}>
            ❓ {t(language, 'helpModalTitle')}
          </h2>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center', flexWrap: 'wrap' }}>
            <div className="lang-toggle compact">
              <button
                type="button"
                className={`lang-btn ${language === 'en' ? 'active' : ''}`}
                onClick={() => onChangeLanguage('en')}
              >
                EN
              </button>
              <button
                type="button"
                className={`lang-btn ${language === 'hu' ? 'active' : ''}`}
                onClick={() => onChangeLanguage('hu')}
              >
                HU
              </button>
            </div>
            <button type="button" className="ctrl-btn" onClick={onClose}>
              ✕
            </button>
          </div>
        </div>

        <p style={{ fontSize: '0.8rem', color: '#6c5b4f', margin: '0 0 10px' }}>
          {hu
            ? 'Amíg ez az ablak nyitva van, a játék szünetel — olvass nyugodtan!'
            : 'The game is paused while this cheat sheet is open — read at your own pace!'}
        </p>

        <div className="help-tabs">
          <button
            type="button"
            className={`help-tab ${tab === 'basics' ? 'active' : ''}`}
            onClick={() => setTab('basics')}
          >
            {t(language, 'helpTabBasics')}
          </button>
          <button
            type="button"
            className={`help-tab ${tab === 'resources' ? 'active' : ''}`}
            onClick={() => setTab('resources')}
          >
            {t(language, 'helpTabResources')}
          </button>
          <button
            type="button"
            className={`help-tab ${tab === 'stats' ? 'active' : ''}`}
            onClick={() => setTab('stats')}
          >
            {t(language, 'helpTabStats')}
          </button>
          <button
            type="button"
            className={`help-tab ${tab === 'towers' ? 'active' : ''}`}
            onClick={() => setTab('towers')}
          >
            {t(language, 'helpTabTowers')}
          </button>
          <button
            type="button"
            className={`help-tab ${tab === 'friends' ? 'active' : ''}`}
            onClick={() => setTab('friends')}
          >
            {t(language, 'helpTabFriends')}
          </button>
        </div>

        <div className="help-body">
          {tab === 'basics' && (
            <div className="help-grid">
              <div className="help-item">
                <strong>🎯 {hu ? 'Mi a cél?' : 'What is Tower Defense?'}</strong>
                <p>
                  {hu
                    ? 'Ünnepi stresszorok (bevásárlókocsik, rokonok, főnökök) menetelnek az úton a Menedéked felé. Építs vicces tornyokat a világító (+) helyekre, hogy megállítsd őket, mielőtt elfogy a Józan Eszed!'
                    : 'Holiday stressors march along the road toward your Sanctuary. Place funny towers on the glowing (+) pads to stop them before they reach home and drain your Sanity!'}
                </p>
              </div>
              <div className="help-item">
                <strong>🏗️ {hu ? 'Építés és Fejlesztés' : 'Build & Upgrade'}</strong>
                <p>
                  {hu
                    ? 'Koppints egy toronyra az arzenálban (vagy 1–8 gombbal) — mobilon is azonnal megjelenik a leírása! Ezután koppints egy (+) helyre. A lerakott toronyra kattintva fejleszthetsz: a 2. szint után 2 különleges 3. szintű ág közül választhatsz!'
                    : 'Tap a tower on the right (or press 1–8) to read its Build Preview card, then tap a (+) pad. Click any placed tower to upgrade: after Lv. 2, choose one of TWO unique Tier-3 specializations!'}
                </p>
              </div>
              <div className="help-item">
                <strong>🌊 {hu ? 'Hullámok és Főnök' : 'Waves & Bosses'}</strong>
                <p>
                  {hu
                    ? 'Mind a 10 pálya 15 hullámból áll. A „Következő” gombbal előbb is indíthatod a következőt bónusz €-ért! A 15. hullámban érkezik a pálya egyedi Főnöke — a 10. pályán pedig éjféli visszaszámlálással!'
                    : 'Every stage (1–10) has 15 waves. Tap Send Wave early for bonus €! On Wave 15, the stage’s unique Boss arrives — culminating in the Stage 10 Midnight Countdown!'}
                </p>
              </div>
              <div className="help-item">
                <strong>🔍 {hu ? 'Kattints bárkire!' : 'Click Anyone to Inspect!'}</strong>
                <p>
                  {hu
                    ? 'Kattints bármelyik ellenségre, főnökre vagy barátságos járókelőre az úton — a pálya alatti sávban azonnal látod a képességeit, sebességét és gyengeségeit.'
                    : 'Tap any enemy, boss, or friendly walker on the road to see their funny description, live HP/Cheer, special perks, and active status effects in the bar below the map.'}
                </p>
              </div>
            </div>
          )}

          {tab === 'resources' && (
            <div className="help-grid">
              <div className="help-item">
                <strong>💶 {hu ? 'Ünnepi Büdzsé (€)' : 'Budget (€)'}</strong>
                <p>
                  {hu
                    ? 'Tornyok építésére, fejlesztésére és Lelkesítésre (☕) kell. Legyőzött stresszorokból, hullámbónuszból, Excel Manóból és Szerencselencséből jön.'
                    : 'Spent on building, upgrading, and Pep Talks (☕). Earned from soothing stressors, wave clears, Spreadsheet Elves, and Lucky Lentils.'}
                </p>
              </div>
              <div className="help-item">
                <strong>❤️ {hu ? 'Józan Ész (HP)' : 'Sanity (HP)'}</strong>
                <p>
                  {hu
                    ? 'Ha egy ellenség eléri a Menedéket, csökken a Józan Eszed (a főnökök -5-öt sebeznek). Ha 0-ra esik, Ünnepi Kiégés! Gyógyítható: Váratlan Ölelés, Nagyi, Kiskutya, Dilemmák.'
                    : 'Drops when stressors reach your Sanctuary (bosses deal -5). At 0, you hit Holiday Burnout! Healed by Unexpected Hug, Grandma, Puppy, and Dilemmas.'}
                </p>
              </div>
              <div className="help-item">
                <strong>
                  ⚡ {hu ? 'Szociális Akksi és 🚽 WC!' : 'Social Battery & 🚽 WC! Burnout'}
                </strong>
                <p>
                  {hu
                    ? 'A harcoló tornyok lövésenként fáradnak. 0%-nál „kiégnek” és a WC-re szöknek (-50% támadási sebesség). Töltsd vissza Forralt Borral, Agancsos Kutyival, ☕ Lelkesítéssel (15€) vagy Q Csodával!'
                    : 'Combat towers spend battery each shot. At 0% they burn out and hide in the bathroom (WC!, -50% fire rate). Recharge with Forralt Bor, Antler Pup, ☕ Pep Talk (15€), or the Q Miracle.'}
                </p>
              </div>
              <div className="help-item">
                <strong>
                  ✨ {hu ? 'Ünnepi Varázs (0–100)' : '✨ Holiday Spirit (0–100)'}
                </strong>
                <p>
                  {hu
                    ? 'Ez a „varázserő” (mana) a pálya alatti 4 Szívmelengető Csoda (Q/W/E/R) elsütéséhez! Ellenségekből, járókelőkből, az Agancsos Kutyiból és a Lencsemozsár Szerencsejeléből töltődik.'
                    : 'Your mana meter for casting the 4 Heartwarming Miracles (Q/W/E/R) below the map! Earned from enemies, friendly walkers, Antler Pup, and Lentil Mortar Lucky Marks.'}
                </p>
              </div>
              <div className="help-item" style={{ gridColumn: '1 / -1' }}>
                <strong>💳 {hu ? 'Hitelkártya' : 'Holiday Credit Card'}</strong>
                <p>
                  {hu
                    ? 'Vészhelyzeti kölcsön (+120€ / +250€), de minden hullám végén kamatot von (15% alapértelmezett). Az Excel Manó akár 3%-ig csökkenti a kamatot! A Szerencsés Kéményseprő pedig lefaragja a tartozást.'
                    : 'Borrow emergency cash (+120€ / +250€), but pay compound interest after each wave (15% base). Spreadsheet Elves lower it down to 3%, and the Chimney Sweep forgives debt!'}
                </p>
              </div>
            </div>
          )}

          {tab === 'stats' && (
            <div className="help-grid">
              <div className="help-item">
                <strong>{t(language, 'statDamage')} (Dmg)</strong>
                <p>
                  {hu
                    ? 'Ennyi türelmet (HP-t) vesz le találatonként egy torony az ellenségtől.'
                    : 'How much enemy Patience (HP) each hit removes.'}
                </p>
              </div>
              <div className="help-item">
                <strong>{t(language, 'statRange')} (Range)</strong>
                <p>
                  {hu
                    ? 'A kör sugara (pixelben), ameddig a torony ellát, vagy ameddig a segítő aurája hat.'
                    : 'Radius in map pixels where the tower shoots or applies support auras.'}
                </p>
              </div>
              <div className="help-item">
                <strong>{t(language, 'statRate')} (Rate /s)</strong>
                <p>
                  {hu
                    ? 'Másodpercenkénti lövések vagy hullámok száma. Magasabb szám = gyorsabb támadás!'
                    : 'Shots or pulses per second (/s). Higher means faster attacking!'}
                </p>
              </div>
              <div className="help-item">
                <strong>💥 {hu ? 'Területi / Lánc / Áthatoló' : 'Splash / Chain / Pierce'}</strong>
                <p>
                  {hu
                    ? 'Területi = egy csoportot sebez egyszerre (Bejgli, Lencse). Lánc = átugrik több ellenségre (Fényfüzér). Áthatoló = sorban több ellenségen megy át (Kürtős).'
                    : 'Splash hits a crowd at once (Bejgli, Lentil). Chain jumps across targets (Fairy Tesla). Pierce flies through enemies in a line (Kürtős).'}
                </p>
              </div>
              <div className="help-item">
                <strong>
                  📡 {hu ? 'Aura / Körhullám (Pulse)' : 'Aura / Pulse / Tower Heal'}
                </strong>
                <p>
                  {hu
                    ? 'Aura = folyamatos bónusz a közeli tornyoknak (Forralt Bor, Excel Manó). Körhullám = időnként körben sebez és visszatölti a tornyok ⚡ akksiját (Agancsos Kutyi).'
                    : 'Aura passively buffs neighboring towers (Forralt Bor, Budget Elf). Pulse periodically damages nearby foes AND recharges neighbor towers’ ⚡ battery (Antler Pup).'}
                </p>
              </div>
              <div className="help-item">
                <strong>✨ {hu ? 'Szerencsejel (Lucky Mark)' : 'Lucky Mark'}</strong>
                <p>
                  {hu
                    ? 'A Lencsemozsár jele: amikor a megjelölt ellenség kiesik, extra €-t és extra ✨ Ünnepi Varázst (Csodákhoz!) ad.'
                    : 'From Lentil Mortar: defeated marked enemies drop bonus € Budget AND bonus ✨ Spirit (for Miracles)!'}
                </p>
              </div>
              <div className="help-item">
                <strong>
                  🐌 {hu ? 'Lassítás / Lassítás-ellenállás' : 'Slow & Slow Resist'}
                </strong>
                <p>
                  {hu
                    ? 'A lassított stresszor lassabban halad. A ragasztószalagos vagy vastag ellenségeknél (pl. 35% ellenállás) a lassítás gyengébben hat.'
                    : 'Slowed enemies walk slower. Tape-armored/foggy foes with Slow Resist reduce how strongly slows affect them.'}
                </p>
              </div>
              <div className="help-item">
                <strong>
                  🔥 {hu ? 'Karamell égés / Aura némítva' : 'Caramel Burn / Aura Silenced'}
                </strong>
                <p>
                  {hu
                    ? 'Égés = folyamatos sebzés másodpercenként. Némítva = kikapcsolja az ellenség gyorsító vagy akksiszívó auráját.'
                    : 'Burn deals steady damage over time. Silenced temporarily disables enemy speed or battery-drain auras.'}
                </p>
              </div>
              <div className="help-item">
                <strong>
                  ⚡ {hu ? 'Akksi-szívás / Kézműves adó' : 'Battery Drain / Budget Tax'}
                </strong>
                <p>
                  {hu
                    ? 'Egyes ellenségek és főnökök merítik a tornyok ⚡ akksiját (kolléga, HR, karácsonyfa), vagy €-t vonnak el időnként / bejutáskor (fakanál árus, forralt bor).'
                    : 'Some enemies/bosses drain nearby tower ⚡ battery (coworker, HR, tree) or steal € periodically/on leak (spoon vendor, €9 wine, Twixmas void).'}
                </p>
              </div>
              <div className="help-item">
                <strong>
                  🧬 {hu ? 'Főnök osztódás / Idézés' : 'Boss Split / Minions'}
                </strong>
                <p>
                  {hu
                    ? 'Néhány főnök 50% életerőnél és halálkor apró ellenségekre bomlik (pl. Plusz Csavarok, Girland, Pezsgősdugó), vagy útközben segédeket hív.'
                    : 'Some bosses summon helpers mid-fight or burst into fast mini-enemies at 50% HP and defeat (Extra Screws, Garland, Corks).'}
                </p>
              </div>
            </div>
          )}

          {tab === 'towers' && (
            <div className="help-grid">
              {TOWER_ORDER.map((type) => {
                const def = TOWER_DEFS[type];
                const base = def.levels[0];
                return (
                  <div className="help-item help-tower-row" key={type}>
                    <HelpTowerIcon
                      styleId={artStyle}
                      type={type}
                      icon={def.icon}
                      alt={loc(def.name, language)}
                    />
                    <div className="help-tower-copy">
                      <strong>
                        {def.hotkey}. {loc(def.name, language)} ({base.upgradeCost}€)
                      </strong>
                      <p className="help-tower-role">
                        {loc(def.role, language)}
                      </p>
                      <p>{loc(base.summary, language)}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {tab === 'friends' && (
            <div className="help-grid">
              <div className="help-item">
                <strong>👋 {hu ? 'Barátságos Járókelők' : 'Friendly Cute Walkers'}</strong>
                <p>
                  {hu
                    ? 'Sárga/zöld fénykörben sétálnak az úton — a tornyok sosem lőnek rájuk! Kattints rájuk a köszöntésért (vagy a Forralt Bor / Agancsos Kutyi automatikusan üdvözli őket!).'
                    : 'They stroll along the road inside glowing gold/green halos—towers NEVER hurt them! Tap waving friends (👋) for instant gifts, or let Forralt Bor / Antler Pup auto-greet them.'}
                </p>
              </div>
              <div className="help-item">
                <strong>💚 {hu ? 'Jókedv (Cheer)' : 'Cheer Protection'}</strong>
                <p>
                  {hu
                    ? 'Ha egy ellenség nekikütközik, csökken a jókedvük. Ha elérik a Menedéket, hatalmas jutalmat adnak! (Ha 0-ra esik, csak hazaszaladnak, nem veszítesz Józan Eszet.)'
                    : 'Bumping into stressors drains their Cheer. If they reach the Sanctuary, you earn big bonuses! (At 0 Cheer they simply slip home—zero Sanity lost.)'}
                </p>
              </div>
              <div className="help-item">
                <strong>🃏 {hu ? 'Ünnepi Dilemmák' : 'Holiday Dilemma Cards'}</strong>
                <p>
                  {hu
                    ? 'Páros hullámok (2, 4, 6…) után egy vicces élethelyzet ugrik fel. A/B/C gombokkal vagy kattintással választhatsz. Minden humorstílus önállóan érthető!'
                    : 'Appear after even waves (2, 4, 6…). Pick A, B, or C to trigger real tactical trade-offs. Every comedy mode stands completely on its own!'}
                </p>
              </div>
              <div className="help-item">
                <strong>⌨️ {hu ? 'Gyorsbillentyűk' : 'Keyboard Shortcuts'}</strong>
                <p>
                  {hu
                    ? '1–8: tornyok · Q/W/E/R: Csodák · M: Zene be/ki · Szóköz: Szünet · H / ?: Súgó · A/B/C: Dilemma · Esc: bezárás.'
                    : '1–8: Towers · Q/W/E/R: Miracles · M: Music toggle · Space: Pause · H / ?: Help · A/B/C: Dilemma · Esc: close.'}
                </p>
              </div>
              <div className="help-item" style={{ gridColumn: '1 / -1' }}>
                <strong>♾️ {hu ? 'Végtelen 2. Év+ és Káosz-módosítók' : 'Endless Year 2+ & Chaos Modifiers'}</strong>
                <p>
                  {hu
                    ? 'Indítsd el a főmenüből vagy bármelyik győzelem után! A hullámok végtelenül jönnek, 3 hullámonként új Káosz-módosító aktiválódik, és minden 5. hullámban visszatér egy ünnepi főnök.'
                    : 'Launch from the Title Screen or after any Victory! Waves scale infinitely, a new Chaos Modifier rotates every 3 waves, and a returning Holiday Boss crashes every 5th wave.'}
                </p>
              </div>
            </div>
          )}
        </div>

        <div style={{ marginTop: 14, display: 'flex', gap: 10, justifyContent: 'center', flexWrap: 'wrap' }}>
          <button
            type="button"
            className="primary-btn"
            style={{ padding: '9px 26px', fontSize: '0.98rem' }}
            onClick={onClose}
          >
            {t(language, 'closeBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
