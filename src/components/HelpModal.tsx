import { useState } from 'react';
import { t } from '../i18n/translations';
import type { Language } from '../i18n/types';

interface HelpModalProps {
  language: Language;
  onChangeLanguage: (lang: Language) => void;
  onClose: () => void;
}

type HelpTab = 'basics' | 'resources' | 'stats' | 'friends';

export function HelpModal({ language, onChangeLanguage, onClose }: HelpModalProps) {
  const [tab, setTab] = useState<HelpTab>('basics');
  const hu = language === 'hu';

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-card help-card" onClick={(e) => e.stopPropagation()}>
        <div className="dilemma-header" style={{ marginBottom: 8 }}>
          <h2 className="modal-title" style={{ fontSize: '1.45rem', margin: 0 }}>
            ❓ {t(language, 'helpModalTitle')}
          </h2>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
            <div className="lang-toggle compact">
              <button type="button" className={`lang-btn ${language === 'en' ? 'active' : ''}`} onClick={() => onChangeLanguage('en')}>EN</button>
              <button type="button" className={`lang-btn ${language === 'hu' ? 'active' : ''}`} onClick={() => onChangeLanguage('hu')}>HU</button>
            </div>
            <button type="button" className="ctrl-btn" onClick={onClose}>✕</button>
          </div>
        </div>

        <p style={{ fontSize: '0.8rem', color: '#6c5b4f', margin: '0 0 10px' }}>
          {hu
            ? 'Amíg ez az ablak nyitva van, a játék szünetel — olvass nyugodtan!'
            : 'The game is paused while this cheat sheet is open — read at your own pace!'}
        </p>

        <div className="help-tabs">
          <button type="button" className={`help-tab ${tab === 'basics' ? 'active' : ''}`} onClick={() => setTab('basics')}>
            {t(language, 'helpTabBasics')}
          </button>
          <button type="button" className={`help-tab ${tab === 'resources' ? 'active' : ''}`} onClick={() => setTab('resources')}>
            {t(language, 'helpTabResources')}
          </button>
          <button type="button" className={`help-tab ${tab === 'stats' ? 'active' : ''}`} onClick={() => setTab('stats')}>
            {t(language, 'helpTabStats')}
          </button>
          <button type="button" className={`help-tab ${tab === 'friends' ? 'active' : ''}`} onClick={() => setTab('friends')}>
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
                    ? 'Ünnepi stresszorok (bevásárlókocsik, főnökök) menetelnek az úton a Menedéked felé. Építs vicces tornyokat a világító (+) helyekre, hogy megállítsd őket, mielőtt elfogy a Józan Eszed!'
                    : 'Holiday stressors march along the road toward your Sanctuary. Place funny towers on the glowing (+) pads to soothe/stop them before they reach home and drain your Sanity!'}
                </p>
              </div>
              <div className="help-item">
                <strong>🏗️ {hu ? 'Építés és Fejlesztés' : 'Build & Upgrade'}</strong>
                <p>
                  {hu
                    ? 'Válassz tornyot jobb oldalon (vagy 1–8 gombbal), kattints egy (+) helyre. Kattints egy lerakott toronyra a fejlesztéshez: a 2. szint után két különleges 3. szintű ág közül választhatsz!'
                    : 'Pick a tower on the right (or press 1–8) and click a (+) pad. Click any placed tower to upgrade: after Lv. 2, choose one of TWO unique Tier-3 specializations!'}
                </p>
              </div>
              <div className="help-item">
                <strong>🌊 {hu ? 'Hullámok és Főnök' : 'Waves & Bosses'}</strong>
                <p>
                  {hu
                    ? 'Minden pálya 15 hullámból áll. A „Következő hullám” gombbal előbb is indíthatod a következőt bónusz €-ért! A 15. hullámban érkezik a pálya egyedi Főnöke.'
                    : 'Every stage has 15 waves. Click Send Wave early for bonus €! On Wave 15, the stage’s unique Boss arrives with special powers.'}
                </p>
              </div>
              <div className="help-item">
                <strong>🔍 {hu ? 'Kattints bárkire!' : 'Click Anyone to Inspect!'}</strong>
                <p>
                  {hu
                    ? 'Kattints bármelyik ellenségre, főnökre vagy barátságos járókelőre az úton — a pálya alatti sávban azonnal látod a képességeit, sebességét és gyengeségeit.'
                    : 'Click any enemy, boss, or friendly walker on the road to see their funny description, live HP/Cheer, special perks, and active status effects in the bar below the map.'}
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
                    ? 'Tornyok építésére, fejlesztésére és Lelkesítésre (☕) kell. Stresszorokból, hullámbónuszból, Excel Manóból és Szerencselencséből jön.'
                    : 'Spent on building, upgrading, and Pep Talks (☕). Earned from soothing stressors, wave clears, Spreadsheet Elves, and Lucky Lentils.'}
                </p>
              </div>
              <div className="help-item">
                <strong>❤️ {hu ? 'Józan Ész (HP)' : 'Sanity (HP)'}</strong>
                <p>
                  {hu
                    ? 'Ha egy ellenség eléri a Menedéket, csökken a Józan Eszed (a főnökök -5-öt sebeznek). Ha 0-ra esik, Ünnepi Kiégés! Gyógyítható: Váratlan Ölelés, Nagyi, Kiskutya.'
                    : 'Drops when stressors reach your Sanctuary (bosses deal -5). At 0, you hit Holiday Burnout! Healed by Unexpected Hug, Grandma, Puppy, and Dilemmas.'}
                </p>
              </div>
              <div className="help-item">
                <strong>⚡ {hu ? 'Szociális Akksi és 🚽 WC!' : 'Social Battery & 🚽 WC! Burnout'}</strong>
                <p>
                  {hu
                    ? 'A harcoló tornyok lövésenként fáradnak. 0%-nál „WC!-re menekülnek” (-50% tempó). Töltsd vissza Forralt Borral, Agancsos Kutyival, ☕ Lelkesítéssel (15€) vagy Q Csodával!'
                    : 'Combat towers spend battery each shot. At 0% they hide in the bathroom (WC!, -50% fire rate). Recharge with Forralt Bor, Antler Puppy, ☕ Pep Talk (15€), or the Q Miracle.'}
                </p>
              </div>
              <div className="help-item">
                <strong>💳 {hu ? 'Hitelkártya és ✨ Lélek' : 'Credit Card & ✨ Holiday Spirit'}</strong>
                <p>
                  {hu
                    ? 'A Kártyával kérhetsz gyors kölcsönt (+120€/+250€), de hullám végén kamatot von (15% alap, az Excel Manó akár 3%-ra csökkenti!). A Lélek (0–100) a Q/W/E/R Csodákat tölti.'
                    : 'Borrow emergency cash (+120€/+250€), but pay wave-end compound interest (15% base, lowered down to 3% by Spreadsheet Elves!). Spirit (0–100) powers your Q/W/E/R Miracles.'}
                </p>
              </div>
            </div>
          )}

          {tab === 'stats' && (
            <div className="help-grid">
              <div className="help-item"><strong>{t(language, 'statDamage')} (Dmg)</strong><p>{hu ? 'Ennyi türelmet (HP-t) vesz le találatonként egy torony.' : 'How much enemy Patience (HP) each shot removes.'}</p></div>
              <div className="help-item"><strong>{t(language, 'statRange')} (Range)</strong><p>{hu ? 'A kör sugara (pixelben), ameddig a torony ellát vagy az aurája hat.' : 'Radius in map pixels where the tower can shoot or apply support auras.'}</p></div>
              <div className="help-item"><strong>{t(language, 'statRate')} (Rate)</strong><p>{hu ? 'Másodpercenkénti lövések száma (/s). Magasabb = gyorsabb!' : 'Shots or pulses per second (/s). Higher means faster attacking!'}</p></div>
              <div className="help-item"><strong>{t(language, 'statSoothed')}</strong><p>{hu ? 'Hány stresszort nyugtatott meg (győzött le) eddig ez a torony.' : 'Total stressors defeated/soothed by this tower so far.'}</p></div>
              <div className="help-item"><strong>{t(language, 'statSpeedBuff')} / {t(language, 'statRangeBuff')}</strong><p>{hu ? 'Támogató torony bónusza a közelében lévő többi toronynak.' : 'Aura buff granted by this support tower to neighboring towers.'}</p></div>
              <div className="help-item"><strong>{t(language, 'statWaveIncome')} / {t(language, 'statInterestCut')}</strong><p>{hu ? 'Excel Manó: extra € minden hullám végén, és kamatcsökkentés a Hitelkártyára.' : 'Spreadsheet Elf: bonus € every wave clear and lower Credit Card interest rate.'}</p></div>
              <div className="help-item"><strong>✨ {hu ? 'Szerencsejel' : 'Lucky Mark'}</strong><p>{hu ? 'A Lencsemozsár jele: ha a megjelölt stresszor kiesik, extra €-t és Lelket ad!' : 'From Lentil Mortar: defeated marked enemies drop bonus € and extra Spirit!'}</p></div>
              <div className="help-item"><strong>🔇 {hu ? 'Aura némítva / Lassítás' : 'Silenced / Slowed / Burn'}</strong><p>{hu ? 'Némítva = főnök/kolléga aura kikapcsol. Égés = folyamatos karamell sebzés.' : 'Silenced disables enemy speed/drain auras. Burn deals damage over time.'}</p></div>
            </div>
          )}

          {tab === 'friends' && (
            <div className="help-grid">
              <div className="help-item">
                <strong>👋 {hu ? 'Barátságos Járókelők' : 'Friendly Cute Walkers'}</strong>
                <p>
                  {hu
                    ? 'Sárga/zöld fénykörben sétálnak az úton — a tornyok sosem lőnek rájuk! Kattints rájuk a köszöntésért (vagy a Forralt Bor / Agancsos Kutyi automatikusan üdvözli őket!).'
                    : 'They stroll along the road inside glowing gold/green halos—towers NEVER hurt them! Click waving friends (👋) for instant gifts, or let Forralt Bor / Antler Puppy auto-greet them.'}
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
                    ? '1–8: tornyok · Q/W/E/R: Csodák · Szóköz: Szünet · H / ?: Súgó · A/B/C: Dilemma · Esc: bezárás.'
                    : '1–8: Towers · Q/W/E/R: Miracles · Space: Pause · H / ?: Help · A/B/C: Dilemma choice · Esc: cancel/close.'}
                </p>
              </div>
            </div>
          )}
        </div>

        <div style={{ marginTop: 14, textAlign: 'center' }}>
          <button type="button" className="primary-btn" style={{ padding: '9px 26px', fontSize: '0.98rem' }} onClick={onClose}>
            {t(language, 'closeBtn')}
          </button>
        </div>
      </div>
    </div>
  );
}
