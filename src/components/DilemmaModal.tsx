import { pickLine } from '../data/comedy';
import { WALKER_DEFS } from '../data/walkers';
import { loc, t } from '../i18n/translations';
import type { Language } from '../i18n/types';
import type { ComedyMode, DilemmaCardDef, DilemmaCategory, DilemmaEffect } from '../types/game';

interface DilemmaModalProps {
  card: DilemmaCardDef;
  language: Language;
  comedyMode: ComedyMode;
  onChoose: (choiceId: string) => void;
  onChangeLanguage: (lang: Language) => void;
  onChangeMode: (mode: ComedyMode) => void;
}

const CATEGORY_COLORS: Record<DilemmaCategory, string> = {
  economic: '#2d6a4f',
  social: '#9b2c3b',
  psychological: '#5c3d99',
  logistical: '#2b6cb0',
  cute: '#d97706',
  culinary: '#c85a32',
};

function getCategoryLabel(lang: Language, cat: DilemmaCategory): string {
  const map: Record<DilemmaCategory, Parameters<typeof t>[1]> = {
    economic: 'catEconomic',
    social: 'catSocial',
    psychological: 'catPsychological',
    logistical: 'catLogistical',
    cute: 'catCute',
    culinary: 'catCulinary',
  };
  return t(lang, map[cat]);
}

function buildEffectPills(fx: DilemmaEffect, lang: Language): { text: string; tone: 'pos' | 'neg' | 'neu' }[] {
  const pills: { text: string; tone: 'pos' | 'neg' | 'neu' }[] = [];
  if (fx.budgetDelta) {
    pills.push({
      text: `${fx.budgetDelta > 0 ? '+' : ''}${fx.budgetDelta}€`,
      tone: fx.budgetDelta > 0 ? 'pos' : 'neg',
    });
  }
  if (fx.sanityDelta) {
    pills.push({
      text: `${fx.sanityDelta > 0 ? '+' : ''}${fx.sanityDelta}❤️`,
      tone: fx.sanityDelta > 0 ? 'pos' : 'neg',
    });
  }
  if (fx.spiritDelta) {
    pills.push({
      text: `${fx.spiritDelta > 0 ? '+' : ''}${fx.spiritDelta}✨`,
      tone: fx.spiritDelta > 0 ? 'pos' : 'neg',
    });
  }
  if (fx.debtDelta) {
    pills.push({
      text: `${t(lang, 'fxDebt')} ${fx.debtDelta > 0 ? '+' : ''}${fx.debtDelta}€`,
      tone: fx.debtDelta < 0 ? 'pos' : 'neg',
    });
  }
  if (fx.batteryAllDelta) {
    pills.push({
      text: `${t(lang, 'fxBatteryAll')} ${fx.batteryAllDelta > 0 ? '+' : ''}${fx.batteryAllDelta}%`,
      tone: fx.batteryAllDelta > 0 ? 'pos' : 'neg',
    });
  }
  if (fx.fireRateBoostNextWave) {
    pills.push({
      text: `+${Math.round(fx.fireRateBoostNextWave * 100)}% ${t(lang, 'fxRateNextWave')}`,
      tone: 'pos',
    });
  }
  if (fx.reduceMiracleCooldowns) {
    pills.push({
      text: `${t(lang, 'fxMiracleCd')} -${fx.reduceMiracleCooldowns}s`,
      tone: 'pos',
    });
  }
  if (fx.spawnWalkerNextWave) {
    pills.push({
      text: `${WALKER_DEFS[fx.spawnWalkerNextWave].icon} ${t(lang, 'fxExtraWalker')}`,
      tone: 'neu',
    });
  }
  return pills;
}

export function DilemmaModal({
  card,
  language,
  comedyMode,
  onChoose,
  onChangeLanguage,
  onChangeMode,
}: DilemmaModalProps) {
  const letters = ['A', 'B', 'C'];
  const promptText = pickLine(comedyMode, card.prompt, language, 0);

  return (
    <div className="modal-backdrop">
      <div className="modal-card dilemma-card">
        <div className="dilemma-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <span className="mode-badge" style={{ background: CATEGORY_COLORS[card.category], margin: 0 }}>
              {getCategoryLabel(language, card.category)}
            </span>
            <span className="dilemma-kicker">{t(language, 'dilemmaKicker')}</span>
          </div>
          <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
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
            <select
              className="mode-select-pill"
              aria-label="Comedy Mode"
              value={comedyMode}
              onChange={(e) => onChangeMode(e.target.value as ComedyMode)}
              style={{ fontSize: '0.72rem', padding: '3px 6px' }}
            >
              <option value="sitcom">Sitcom</option>
              <option value="spicy">Spicy</option>
              <option value="absurdist">Absurd</option>
            </select>
          </div>
        </div>

        <h2 className="dilemma-title">
          <span>{card.icon}</span> {loc(card.title, language)}
        </h2>
        <p className="dilemma-prompt">{promptText}</p>

        <div className="dilemma-choices">
          {card.choices.map((choice, idx) => {
            const pills = buildEffectPills(choice.effects, language);
            return (
              <button
                key={choice.id}
                type="button"
                className="dilemma-choice-btn"
                onClick={() => onChoose(choice.id)}
              >
                <div className="dilemma-choice-top">
                  <span className="dilemma-letter">{letters[idx] ?? idx + 1}</span>
                  <span className="dilemma-choice-label">{loc(choice.label, language)}</span>
                </div>
                <div className="dilemma-pills">
                  {pills.map((pill, pi) => (
                    <span key={pi} className={`fx-pill ${pill.tone}`}>
                      {pill.text}
                    </span>
                  ))}
                </div>
              </button>
            );
          })}
        </div>

        <div className="hotkey-hint" style={{ marginTop: 10 }}>
          {t(language, 'dilemmaHint')}
        </div>
      </div>
    </div>
  );
}
