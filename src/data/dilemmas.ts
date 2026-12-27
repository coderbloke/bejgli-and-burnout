import type { DilemmaCardDef } from '../types/game';

export const DILEMMA_CARDS: DilemmaCardDef[] = [
  {
    id: 'cracked_bejgli',
    category: 'culinary',
    icon: '🥖',
    title: { en: 'The Bejgli Cracked!', hu: 'Megrepedt a Bejgli!' },
    prompt: {
      sitcom: {
        en: ['You pulled the first mákos roll from the oven and it split right down the middle. Panic?'],
        hu: ['Kivetted az első mákos rudat a sütőből, és pont középen szétrepedt. Pánik?'],
      },
      spicy: {
        en: ['A structural failure in your pastry now feels like a personal referendum on your adulthood.'],
        hu: ['A tészta szerkezeti hibája most hirtelen a felnőtt léted teljes kudarcának tűnik.'],
      },
      absurdist: {
        en: ['ALERT: The poppy-seed roll has opened a tiny glowing canyon of deliciousness.'],
        hu: ['RIADÓ: A mákos rúd egy fénylő, illatos kanyont nyitott a tepsin.'],
      },
    },
    choices: [
      {
        id: 'powder_sugar',
        label: { en: 'Dust it with powdered sugar & pretend it’s art', hu: 'Szórd meg porcukorral: „direkt rusztikus”' },
        reaction: {
          sitcom: { en: ['Honestly, it looks cozy and tastes even better.'], hu: ['Őszintén szólva így még finomabb!'] },
          spicy: { en: ['Cosmetic cover-up approved by HR.'], hu: ['A PR-osztály jóváhagyta a takarást.'] },
          absurdist: { en: ['Snowstorm camouflage applied!'], hu: ['Hóvihar-álca aktiválva!'] },
        },
        effects: { spiritDelta: 12, sanityDelta: 1 },
      },
      {
        id: 'rebake_pan',
        label: { en: 'Panic-buy premium ingredients & rebake', hu: 'Pánikvásárlás: prémium alapanyag, új sütés' },
        reaction: {
          sitcom: { en: ['Now you have TWO rolls and one tired wallet.'], hu: ['Most van KÉT bejglid és egy fáradt pénztárcád.'] },
          spicy: { en: ['Perfectionism costs €35 a tray.'], hu: ['A perfekcionizmus ára 35€ tepsinként.'] },
          absurdist: { en: ['DOUBLE BEJGLI PROTOCOL ENGAGED!'], hu: ['DUPLA BEJGLI PROTOKOLL!'] },
        },
        effects: { budgetDelta: -35, fireRateBoostNextWave: 0.25 },
      },
      {
        id: 'eat_evidence',
        label: { en: 'Eat the evidence immediately in the kitchen', hu: 'Edd meg a bizonyítékot a konyhában' },
        reaction: {
          sitcom: { en: ['What cracked roll? Never saw one.'], hu: ['Milyen repedt rúd? Nem láttam semmit.'] },
          spicy: { en: ['Zero regrets, maximum carbs.'], hu: ['Nulla bűntudat, max szénhidrát.'] },
          absurdist: { en: ['Evidence absorbed into cozy power!'], hu: ['A bizonyíték erővé alakult!'] },
        },
        effects: { sanityDelta: 2, batteryAllDelta: 25 },
      },
    ],
  },
  {
    id: 'aunt_ilona',
    category: 'social',
    icon: '🗣️',
    title: { en: 'Aunt Ilona’s Question', hu: 'Ilonka Néni Kérdése' },
    prompt: {
      sitcom: {
        en: ['Aunt Ilona leans in with a glass of wine: "So… still single, or is there news?"'],
        hu: ['Ilonka néni közelebb hajol egy pohár borral: „Na és… még mindig nincs senki?”'],
      },
      spicy: {
        en: ['She waited precisely 11 minutes after hello to audit your romantic KPIs.'],
        hu: ['Pontosan 11 percet várt a szia után, hogy átvilágítsa a magánéleted KPI-jait.'],
      },
      absurdist: {
        en: ['A miniature interrogation spotlight clicks on above the potato salad.'],
        hu: ['Kihallgató reflektor gyullad ki a krumplisaláta felett.'],
      },
    },
    choices: [
      {
        id: 'polite_deflect',
        label: { en: 'Compliment her hair & change the subject', hu: 'Dicsérd meg a frizuráját és válts témát' },
        reaction: {
          sitcom: { en: ['Smooth deflection! Disaster averted with grace.'], hu: ['Profi hárítás! Krízis elegánsan elhárítva.'] },
          spicy: { en: ['Diplomacy level 99.'], hu: ['99-es szintű diplomácia.'] },
          absurdist: { en: ['CONVERSATION PARRIED!'], hu: ['BESZÉLGETÉS HÁRÍTVA!'] },
        },
        effects: { spiritDelta: 10, batteryAllDelta: -10, fireRateBoostNextWave: 0.15 },
      },
      {
        id: 'adopt_joke',
        label: { en: 'Say you’re happily married to your Wi-Fi router', hu: 'Mondd, hogy boldog házasságban élsz a routerrel' },
        reaction: {
          sitcom: { en: ['The whole table actually laughed!'], hu: ['Az egész asztal nevetett!'] },
          spicy: { en: ['At least the router never ghosts you.'], hu: ['A router legalább mindig elérhető.'] },
          absurdist: { en: ['WIFI MARRIAGE BLESSING RECEIVED!'], hu: ['WIFI-HÁZASSÁG ÁLDÁS!'] },
        },
        effects: { sanityDelta: 1, spiritDelta: 14 },
      },
    ],
  },
  {
    id: 'shivering_puppy',
    category: 'cute',
    icon: '🐾',
    title: { en: 'A Shivering Puppy', hu: 'Didergő Kiskutya' },
    prompt: {
      sitcom: {
        en: ['A tiny fluffy puppy is shivering beside the Advent chestnut stand, staring right at you.'],
        hu: ['Egy pici, bozontos kölyökkutya didereg a sültgesztenyés bódé mellett, és rád néz.'],
      },
      spicy: {
        en: ['Your bank account says "NO." Your soul just threw the bank account into a snowdrift.'],
        hu: ['A számlád azt üvölti, „NE.” A lelked épp bedobta a számlát a hóba.'],
      },
      absurdist: {
        en: ['A fluff orb of magnitude 9.8 has locked onto your heartstrings.'],
        hu: ['Egy 9,8-as erősségű szőrgombóc rácsatlakozott a szívedre.'],
      },
    },
    choices: [
      {
        id: 'scarf_warm',
        label: { en: 'Give it your warm scarf & a snack (-20€)', hu: 'Add oda a sálad és egy falatot (-20€)' },
        reaction: {
          sitcom: { en: ['Pure warmth! He wants to walk with you next wave.'], hu: ['Tiszta szeretet! Veled sétál a következő hullámban.'] },
          spicy: { en: ['Best €20 you spent all quarter.'], hu: ['A legjobb 20€ idén.'] },
          absurdist: { en: ['FLOOF ALLY SUMMONED!'], hu: ['BUNDÁS SZÖVETSÉGES MEGIDÉZVE!'] },
        },
        effects: { budgetDelta: -20, sanityDelta: 2, spiritDelta: 15, spawnWalkerNextWave: 'stray_puppy' },
      },
      {
        id: 'call_shelter',
        label: { en: 'Call the cozy local volunteer shelter', hu: 'Hívd a helyi állatmentőket' },
        reaction: {
          sitcom: { en: ['Safe, warm, and headed to a loving bed!'], hu: ['Biztonságban van és meleg helyre kerül!'] },
          spicy: { en: ['Responsible kindness counts double.'], hu: ['A felelős kedvesség duplán számít.'] },
          absurdist: { en: ['RESCUE SLEIGH DISPATCHED!'], hu: ['MENTŐSZÁN ÚTON!'] },
        },
        effects: { spiritDelta: 12, batteryAllDelta: 20 },
      },
    ],
  },
  {
    id: 'secret_santa_espresso',
    category: 'economic',
    icon: '🎁',
    title: { en: 'Secret Santa €10 Limit', hu: 'Titkos Mikulás 10€ Limit' },
    prompt: {
      sitcom: {
        en: ['The gift limit is €10… and someone just unwrapped a gleaming espresso maker.'],
        hu: ['A limit 10 euró… valaki meg épp egy csillogó eszpresszógépet bontott ki.'],
      },
      spicy: {
        en: ['Your €9.99 cinnamon candle suddenly feels like a public apology.'],
        hu: ['A 9,99€-s fahéjas gyertyád hirtelen nyilvános bocsánatkérésnek tűnik.'],
      },
      absurdist: {
        en: ['The office gift table has ruptured the laws of retail physics.'],
        hu: ['Az irodai ajándékasztal megszegte a fizika törvényeit.'],
      },
    },
    choices: [
      {
        id: 'match_chaos',
        label: { en: 'Emergency-upgrade your gift (-40€)', hu: 'Vészhelyzeti ajándék-turbó (-40€)' },
        reaction: {
          sitcom: { en: ['Okay, maybe overkill—but you looked generous!'], hu: ['Talán túlzás, de nagyon jófejnek tűntél!'] },
          spicy: { en: ['Keeping up with the elves hurts.'], hu: ['Fáj a verseny a manókkal.'] },
          absurdist: { en: ['GIFT ESCALATION COMPLETE!'], hu: ['AJÁNDÉK-ESZKALÁCIÓ KÉSZ!'] },
        },
        effects: { budgetDelta: -40, spiritDelta: 20, fireRateBoostNextWave: 0.15 },
      },
      {
        id: 'proud_candle',
        label: { en: 'Own your €10 scented candle with pride', hu: 'Vállald büszkén a 10€-s gyertyát' },
        reaction: {
          sitcom: { en: ['You actually followed the rules! Hero.'], hu: ['Legalább te betartottad a szabályt!'] },
          spicy: { en: ['Fiscal integrity is sexy.'], hu: ['A pénzügyi józanság menő.'] },
          absurdist: { en: ['CANDLE HONOR RESTORED!'], hu: ['A GYERTYA BECSÜLETE HELYREÁLLT!'] },
        },
        effects: { budgetDelta: 25, batteryAllDelta: 20 },
      },
    ],
  },
  {
    id: 'tangled_lights_2016',
    category: 'logistical',
    icon: '💡',
    title: { en: 'The 2016 Light Knot', hu: 'A 2016-os Fényfüzér-csomó' },
    prompt: {
      sitcom: {
        en: ['You put the fairy lights away "neatly" last year. Now they form a basketball-sized sphere.'],
        hu: ['Tavaly „szépen” elraktad a fényfüzért. Most egy kosárlabda méretű gömb lett belőle.'],
      },
      spicy: {
        en: ['Time is a flat circle, and so is this extension cord from the Obama era.'],
        hu: ['Az idő körbejár, akárcsak ez a kábelgubanc.'],
      },
      absurdist: {
        en: ['A non-Euclidean knot whispers faintly in Morse code.'],
        hu: ['Egy nem-euklideszi csomó halkan morzejeleket suttog.'],
      },
    },
    choices: [
      {
        id: 'zen_untangle',
        label: { en: 'Untangle patiently with hot cocoa', hu: 'Bogozd ki türelmesen kakaó mellett' },
        reaction: {
          sitcom: { en: ['It worked! Every single bulb shines!'], hu: ['Sikerült! Minden egyes izzó világít!'] },
          spicy: { en: ['Unexpectedly meditative.'], hu: ['Váratlanul nyugtató volt.'] },
          absurdist: { en: ['TESLA OVERCHARGE UNLOCKED!'], hu: ['TESLA TÚLTÖLTÉS AKTÍV!'] },
        },
        effects: { fireRateBoostNextWave: 0.25, batteryAllDelta: -10, spiritDelta: 10 },
      },
      {
        id: 'buy_new',
        label: { en: 'Buy a brand-new set (-30€)', hu: 'Vegyél egy vadonatúj szettet (-30€)' },
        reaction: {
          sitcom: { en: ['Problem deferred until next November!'], hu: ['Probléma elhalasztva jövő novemberig!'] },
          spicy: { en: ['Classic adulthood move.'], hu: ['Klasszikus felnőtt megoldás.'] },
          absurdist: { en: ['NEW LIGHTS! OLD KNOT JOINS MUSEUM.'], hu: ['ÚJ FÉNYEK! A RÉGI MEGY A MÚZEUMBA.'] },
        },
        effects: { budgetDelta: -30, sanityDelta: 1, batteryAllDelta: 25 },
      },
    ],
  },
  {
    id: 'courier_window',
    category: 'logistical',
    icon: '📦',
    title: { en: 'The Courier Lie', hu: 'A Futár Ígérete' },
    prompt: {
      sitcom: {
        en: ['SMS: "Your parcel arrives between 08:00 and 19:00. Wait outside and blink twice."'],
        hu: ['SMS: „Csomagja 8:00 és 19:00 között érkezik. Ne merjen pislogni.”'],
      },
      spicy: {
        en: ['You didn’t leave the couch for 9 hours and still got "Sorry we missed you!"'],
        hu: ['9 óráig nem mentél ki a szobából, mégis jött a „Sajnos nem találtuk otthon!”'],
      },
      absurdist: {
        en: ['The parcel exists in a quantum state between Budapest and Mars.'],
        hu: ['A csomag kvantumállapotban lebeg Budapest és a Mars között.'],
      },
    },
    choices: [
      {
        id: 'sprint_locker',
        label: { en: 'Sprint to the parcel locker in slush', hu: 'Rohanás a csomagautomatához latyakban' },
        reaction: {
          sitcom: { en: ['Got it! Wet socks, victorious heart.'], hu: ['Megvan! Vizes zokni, győztes szív.'] },
          spicy: { en: ['Cardio complete for the month.'], hu: ['Havi kardió pipa.'] },
          absurdist: { en: ['LOCKER BOSS DEFEATED!'], hu: ['AUTOMATA-FŐNÖK LEGYŐZVE!'] },
        },
        effects: { budgetDelta: 45, sanityDelta: -1 },
      },
      {
        id: 'tip_courier',
        label: { en: 'Send Mikulás’s fast helper instead', hu: 'Küldd a Mikulás gyors segédjét' },
        reaction: {
          sitcom: { en: ['He’s on his way next wave!'], hu: ['Jön a következő hullámban!'] },
          spicy: { en: ['Outsourcing works.'], hu: ['Működik a kiszervezés.'] },
          absurdist: { en: ['EXPRESS REINDEER COURIER!'], hu: ['EXPRESSZ RÉNSZARVAS-FUTÁR!'] },
        },
        effects: { budgetDelta: -20, spawnWalkerNextWave: 'mikulas_helper', spiritDelta: 8 },
      },
    ],
  },
  {
    id: 'makos_vs_dios',
    category: 'culinary',
    icon: '⚔️',
    title: { en: 'Mákos vs. Diós Civil War', hu: 'Mákos vs. Diós Polgárháború' },
    prompt: {
      sitcom: {
        en: ['Two relatives are fiercely debating which bejgli filling is the one true holiday flavor.'],
        hu: ['Két rokon vérre menően vitatkozik, hogy a mákos vagy a diós az igazi bejgli.'],
      },
      spicy: {
        en: ['This argument has survived three economic crises and zero compromises.'],
        hu: ['Ez a vita túlélt három válságot és nulla kompromisszumot.'],
      },
      absurdist: {
        en: ['Poppy seeds and walnuts have declared rival micronations on the tablecloth.'],
        hu: ['A mák és a dió rivális mikroállamokat kiáltott ki az abroszon.'],
      },
    },
    choices: [
      {
        id: 'team_makos',
        label: { en: 'Declare Team Mákos (calm vibes)', hu: 'Mákos Csapat (nyugalom)' },
        reaction: {
          sitcom: { en: ['Sleepy, cozy, and very delicious.'], hu: ['Álmosító, meleg és isteni.'] },
          spicy: { en: ['Strong poppy solidarity.'], hu: ['Erős mákos összefogás.'] },
          absurdist: { en: ['POPPY REIGN ESTABLISHED!'], hu: ['MÁKOS URALOM!'] },
        },
        effects: { spiritDelta: 15, batteryAllDelta: 25 },
      },
      {
        id: 'team_dios',
        label: { en: 'Declare Team Diós (high energy)', hu: 'Diós Csapat (pörgés)' },
        reaction: {
          sitcom: { en: ['Crunchy and ready for action!'], hu: ['Ropogós és akciókész!'] },
          spicy: { en: ['Nutty courage unlocked.'], hu: ['Diós bátorság feloldva.'] },
          absurdist: { en: ['WALNUT FURY ACTIVATED!'], hu: ['DIÓS HARAG AKTIVÁLVA!'] },
        },
        effects: { fireRateBoostNextWave: 0.25, budgetDelta: 20 },
      },
      {
        id: 'both_peace',
        label: { en: 'Serve BOTH slices to everyone', hu: 'Mindkettőből adj mindenkinek!' },
        reaction: {
          sitcom: { en: ['Instant family peace!'], hu: ['Azonnali családi béke!'] },
          spicy: { en: ['Silence achieved via pastry.'], hu: ['Csend elérve sütemény által.'] },
          absurdist: { en: ['TREATY OF BEJGLI SIGNED!'], hu: ['BEJGLI-BÉKESZERZŐDÉS ALÁÍRVA!'] },
        },
        effects: { budgetDelta: -15, sanityDelta: 2, spiritDelta: 12 },
      },
    ],
  },
  {
    id: 'hr_karaoke',
    category: 'social',
    icon: '🎤',
    title: { en: 'Mandatory Fun Karaoke', hu: 'Kötelező Jókedv Karaoke' },
    prompt: {
      sitcom: {
        en: ['HR hands you the microphone: "Come on, sing a duet for team spirit!"'],
        hu: ['A HR kezedbe nyomja a mikrofont: „Gyerünk, egy duett a csapatszellemért!”'],
      },
      spicy: {
        en: ['Nothing says "unpaid overtime" like screaming Last Christmas next to the CFO.'],
        hu: ['Semmi sem üvölti úgy, hogy „ingyen túlóra”, mint a Last Christmas a főnökkel.'],
      },
      absurdist: {
        en: ['The karaoke machine hungers for awkward falsetto.'],
        hu: ['A karaoke gép kínos falzett énekre szomjazik.'],
      },
    },
    choices: [
      {
        id: 'belt_it',
        label: { en: 'Belt it out horribly with total confidence', hu: 'Énekeld hamisan, teljes önbizalommal' },
        reaction: {
          sitcom: { en: ['Standing ovation! Everyone cried laughing.'], hu: ['Álló taps! Mindenki könnyezett a nevetéstől.'] },
          spicy: { en: ['Promotion odds +5%, dignity -12%.'], hu: ['Előléptetés +5%, méltóság -12%.'] },
          absurdist: { en: ['SONIC JOY WAVE LAUNCHED!'], hu: ['ÖRÖM-HANGROBBANÁS!'] },
        },
        effects: { spiritDelta: 22, batteryAllDelta: -15 },
      },
      {
        id: 'hide_wc',
        label: { en: 'Slip out for a quiet 5-minute breather', hu: 'Szökj ki 5 perc csendes levegőre' },
        reaction: {
          sitcom: { en: ['Ahh… blessed quiet.'], hu: ['Áhh… áldott csend.'] },
          spicy: { en: ['Masterclass in quiet quitting.'], hu: ['Mesterfokú csendes lelépés.'] },
          absurdist: { en: ['STEALTH MODE: COZY!'], hu: ['LOPAKODÁS: KÉNYELMES!'] },
        },
        effects: { batteryAllDelta: 35, sanityDelta: 1 },
      },
    ],
  },
  {
    id: 'grandma_cash',
    category: 'cute',
    icon: '👵',
    title: { en: 'Grandma’s Secret Envelope', hu: 'Nagyi Titkos Borítéka' },
    prompt: {
      sitcom: {
        en: ['Grandma presses a folded bill into your palm: "Don’t tell your mother."'],
        hu: ['Nagyi a kezedbe nyom egy összehajtott bankjegyet: „Anyádnak ne szólj!”'],
      },
      spicy: {
        en: ['Shadow banking, Eastern European grandmother edition. Zero interest rate.'],
        hu: ['Árnyékbankrendszer, magyar nagymama kiadás. Nulla százalék kamattal.'],
      },
      absurdist: {
        en: ['A legendary loot drop materializes directly inside your winter mitten.'],
        hu: ['Legendás zsákmány jelenik meg a kötött kesztyűdben.'],
      },
    },
    choices: [
      {
        id: 'accept_hug',
        label: { en: 'Give her the biggest hug & buy her flowers', hu: 'Öleld meg hatalmasat és vegyél neki virágot' },
        reaction: {
          sitcom: { en: ['Heart permanently warmed.'], hu: ['A szíved örökre feltöltődött.'] },
          spicy: { en: ['Love beats inflation.'], hu: ['A szeretet legyőzi az inflációt.'] },
          absurdist: { en: ['GRANDMA BLESSING +100!'], hu: ['NAGYI ÁLDÁS +100!'] },
        },
        effects: { budgetDelta: 40, sanityDelta: 2, spiritDelta: 12 },
      },
      {
        id: 'invite_her',
        label: { en: 'Help her carry her fresh bejgli tray', hu: 'Segíts cipelni a friss bejgli tálcáját' },
        reaction: {
          sitcom: { en: ['She’ll join you on the next wave!'], hu: ['Veled sétál a következő hullámban!'] },
          spicy: { en: ['Best investment possible.'], hu: ['A lehető legjobb befektetés.'] },
          absurdist: { en: ['ESCORT MISSION: DELICIOUS!'], hu: ['KÍSÉRŐKÜLDETÉS: ISTENI!'] },
        },
        effects: { budgetDelta: 20, spawnWalkerNextWave: 'grandma_bejgli' },
      },
    ],
  },
  {
    id: 'wooden_spoon',
    category: 'economic',
    icon: '🥄',
    title: { en: 'The €18 Artisanal Spoon', hu: 'A 18€-s Kézműves Fakanál' },
    prompt: {
      sitcom: {
        en: ['At the market stall, a vendor whispers that this wooden spoon holds "winter wisdom."'],
        hu: ['A piacon az árus azt suttogja, ez a fakanál „téli bölcsességet” őriz.'],
      },
      spicy: {
        en: ['It’s literally a carved stick, yet somehow you are tempted.'],
        hu: ['Konkrétan egy faragott bot, mégis megfordult a fejedben, hogy megveszed.'],
      },
      absurdist: {
        en: ['The spoon glows with faint cottagecore enchantment.'],
        hu: ['A fakanál halvány kézműves varázsfénnyel ragyog.'],
      },
    },
    choices: [
      {
        id: 'walk_away',
        label: { en: 'Smile politely & keep your money', hu: 'Mosolyogj udvariasan és tartsd meg a pénzed' },
        reaction: {
          sitcom: { en: ['Your kitchen already has five spoons!'], hu: ['Úgyis van már öt otthon!'] },
          spicy: { en: ['Impulse blocked!'], hu: ['Impulzus blokkolva!'] },
          absurdist: { en: ['WALLET ARMOR +10!'], hu: ['PÉNZTÁRCA-PÁNCÉL +10!'] },
        },
        effects: { budgetDelta: 30 },
      },
      {
        id: 'buy_spoon',
        label: { en: 'Buy the ridiculous spoon (-18€)', hu: 'Vedd meg a nevetséges kanalat (-18€)' },
        reaction: {
          sitcom: { en: ['Okay, it IS kinda charming.'], hu: ['Na jó, tényleg elég cuki.'] },
          spicy: { en: ['Treat yourself to absurdity.'], hu: ['Néha kell egy kis hülyeség.'] },
          absurdist: { en: ['+1 WISDOM SPOON EQUIPPED!'], hu: ['+1 BÖLCSESSÉG-KANÁL FELSZERELVE!'] },
        },
        effects: { budgetDelta: -18, spiritDelta: 18, fireRateBoostNextWave: 0.12 },
      },
    ],
  },
  {
    id: 'inflatable_santa',
    category: 'social',
    icon: '🎅',
    title: { en: 'Neighbor’s 4m Inflatable Santa', hu: 'A Szomszéd 4m-es Felfújható Mikulása' },
    prompt: {
      sitcom: {
        en: ['Your neighbor inflated a glowing giant Santa that shines straight into your bedroom window.'],
        hu: ['A szomszéd felfújt egy 4 méteres világító Mikulást, ami pont a hálódba világít.'],
      },
      spicy: {
        en: ['It’s 2:00 AM and your apartment now looks like a runway in Lapland.'],
        hu: ['Hajnali kettő van, a szobád pedig úgy néz ki, mint egy lappföldi kifutópálya.'],
      },
      absurdist: {
        en: ['The nylon titan gently nods in the breeze, asserting yard dominance.'],
        hu: ['A nejlon óriás lassan bólogat a szélben, uralma alá vonva az utcát.'],
      },
    },
    choices: [
      {
        id: 'join_spirit',
        label: { en: 'Hang a funnier sign: "Same, Santa"', hu: 'Tegyél ki egy vicces táblát: „Én is, Mikulás”' },
        reaction: {
          sitcom: { en: ['Neighbors loved it—instant holiday camaraderie!'], hu: ['A szomszédok imádták!'] },
          spicy: { en: ['Passive-aggression turned wholesome.'], hu: ['Passzív-agresszióból közös poén.'] },
          absurdist: { en: ['NEIGHBORHOOD MEME CREATED!'], hu: ['UTCAI MÉM LÉTREJÖTT!'] },
        },
        effects: { spiritDelta: 18, sanityDelta: 1 },
      },
      {
        id: 'blackout_curtains',
        label: { en: 'Close the blackout curtains & nap', hu: 'Húzd be a sötétítőt és szundíts' },
        reaction: {
          sitcom: { en: ['Sweet, dark peace at last.'], hu: ['Végre édes sötét béke.'] },
          spicy: { en: ['Boundaries measured in fabric thickness.'], hu: ['A határaid sötétítő vastagságban mérhetők.'] },
          absurdist: { en: ['CAVERN MODE ACTIVATED!'], hu: ['BARLANG-ÜZEMMÓD AKTIVÁLVA!'] },
        },
        effects: { batteryAllDelta: 40 },
      },
    ],
  },
  {
    id: 'midnight_spiral',
    category: 'psychological',
    icon: '🌙',
    title: { en: 'Midnight "Did I Do Enough?"', hu: 'Éjféli „Eleget Tettem?” Spirál' },
    prompt: {
      sitcom: {
        en: ['Lying awake wondering if every gift, meal, and text message was "good enough."'],
        hu: ['Ébren fekve azon rágódsz, hogy minden ajándék és üzenet elég jó lett-e.'],
      },
      spicy: {
        en: ['Brain: "Time to replay that one awkward comment from November 9th in 4K."'],
        hu: ['Agy: „Nézzük vissza 4K-ban azt a kínos mondatot november 9-ről!”'],
      },
      absurdist: {
        en: ['Three tiny worry-goblins just opened a spreadsheet inside your pillow.'],
        hu: ['Három kis aggódó manó nyitott egy táblázatot a párnádban.'],
      },
    },
    choices: [
      {
        id: 'self_kindness',
        label: { en: 'Write down 3 cozy things that went right', hu: 'Írj le 3 jó dolgot, ami sikerült' },
        reaction: {
          sitcom: { en: ['You really ARE doing enough.'], hu: ['Tényleg bőven eleget teszel!'] },
          spicy: { en: ['Worry-brain briefly silenced.'], hu: ['Az aggódó agy elhallgatott.'] },
          absurdist: { en: ['GOBLINS DISPERSED BY WARMTH!'], hu: ['A MANÓK ELMENNEK!'] },
        },
        effects: { sanityDelta: 3, spiritDelta: 12 },
      },
      {
        id: 'plan_tomorrow',
        label: { en: 'Channel it into a crisp action list', hu: 'Írj egy gyors, tiszta listát holnapra' },
        reaction: {
          sitcom: { en: ['Towers look sharper already!'], hu: ['Máris hatékonyabbak a tornyok!'] },
          spicy: { en: ['Anxious productivity still hits hard.'], hu: ['A szorongó produktivitás is hatékony.'] },
          absurdist: { en: ['LIST-POWER +20%!'], hu: ['LISTA-ERŐ +20%!'] },
        },
        effects: { fireRateBoostNextWave: 0.2, reduceMiracleCooldowns: 6 },
      },
    ],
  },
  {
    id: 'missing_scissors',
    category: 'logistical',
    icon: '✂️',
    title: { en: 'The Vanishing Scissors', hu: 'Az Eltűnt Olló' },
    prompt: {
      sitcom: {
        en: ['You just had the wrapping scissors 4 seconds ago. They have entered another dimension.'],
        hu: ['4 másodperce még a kezedben volt az olló. Most egy másik dimenzióba került.'],
      },
      spicy: {
        en: ['Tape is stuck to your elbow. The dog is judging you.'],
        hu: ['A cellux a könyöködre ragadt. A kutya ítélkezően néz.'],
      },
      absurdist: {
        en: ['Scissors have joined the mythical Lost Sock Council.'],
        hu: ['Az olló csatlakozott az Elveszett Zoknik Tanácsához.'],
      },
    },
    choices: [
      {
        id: 'fold_cleverly',
        label: { en: 'Use gift bags & pretend it was intentional', hu: 'Dísztáska! Úgy teszel, mintha így tervezted volna' },
        reaction: {
          sitcom: { en: ['Fast, neat, reusable! Genius.'], hu: ['Gyors, szép, újrahasználható! Zseni.'] },
          spicy: { en: ['Work smarter, not sadder.'], hu: ['Okosan, ne fájón!'] },
          absurdist: { en: ['PAPER CRISIS BYPASSED!'], hu: ['PAPÍRKRÍZIS KIKERÜLVE!'] },
        },
        effects: { batteryAllDelta: 25, budgetDelta: -10 },
      },
      {
        id: 'tear_hero',
        label: { en: 'Find them under the sofa & rally!', hu: 'Megtalálod a kanapé alatt és belehúzol!' },
        reaction: {
          sitcom: { en: ['Victory dance with ribbon!'], hu: ['Győzelmi tánc a szalaggal!'] },
          spicy: { en: ['Pure stubborn focus.'], hu: ['Tiszta makacs fókusz.'] },
          absurdist: { en: ['BLADE RECLAIMED!'], hu: ['AZ OLLÓ VISSZASZEREZVE!'] },
        },
        effects: { fireRateBoostNextWave: 0.2, spiritDelta: 8 },
      },
    ],
  },
  {
    id: 'muddy_boots',
    category: 'cute',
    icon: '👢',
    title: { en: 'Muddy Mikulás Boots', hu: 'Sáros Mikulás Csizmák' },
    prompt: {
      sitcom: {
        en: ['Someone left tiny muddy boots by the door hoping for chocolate—not a virgács!'],
        hu: ['Valaki sáros kiscsizmát tett az ablakba, remélve, hogy csoki jön, nem virgács!'],
      },
      spicy: {
        en: ['You’re the one who has to scrub them AND buy the mandarin oranges.'],
        hu: ['Persze neked kell kisuvickolni és megvenni a mandarint is.'],
      },
      absurdist: {
        en: ['The boots sparkle slightly in anticipation of szaloncukor.'],
        hu: ['A csizmák izgatottan csillognak a szaloncukor reményében.'],
      },
    },
    choices: [
      {
        id: 'polish_boots',
        label: { en: 'Polish them bright & add extra oranges', hu: 'Fényesítsd ki és tegyél bele extra mandarint' },
        reaction: {
          sitcom: { en: ['So sweet! Instant holiday spirit!'], hu: ['De édes! Azonnali ünnepi hangulat!'] },
          spicy: { en: ['Wholesome wins every time.'], hu: ['A jóság mindig nyer.'] },
          absurdist: { en: ['MIKULÁS HELPER DISPATCHED!'], hu: ['CSIZMAPUCOLÓ ÚTNAK INDULT!'] },
        },
        effects: { spiritDelta: 16, spawnWalkerNextWave: 'mikulas_helper' },
      },
      {
        id: 'sneak_chocolate',
        label: { en: 'Skip scrubbing, double the chocolate', hu: 'Pucolás marad, dupla csoki megy' },
        reaction: {
          sitcom: { en: ['No complaints heard!'], hu: ['Egy panasz sem volt!'] },
          spicy: { en: ['Pragmatic Santa energy.'], hu: ['Pragmatikus Mikulás-energia.'] },
          absurdist: { en: ['SUGAR RUSH APPROVED!'], hu: ['CUKORSOKK JÓVÁHAGYVA!'] },
        },
        effects: { budgetDelta: -15, fireRateBoostNextWave: 0.22 },
      },
    ],
  },
  {
    id: 'bank_app_check',
    category: 'economic',
    icon: '📱',
    title: { en: 'The Brave Bank App Check', hu: 'Bátor Banki App Ellenőrzés' },
    prompt: {
      sitcom: {
        en: ['You finally peek at your December spending summary. It’s… festive.'],
        hu: ['Végre ránézel a decemberi kiadásaidra. Mondjuk úgy… ünnepi.'],
      },
      spicy: {
        en: ['Three "little treats" per day apparently add up to a small Scandinavian island.'],
        hu: ['Napi három „kis apróság” állítólag kiad egy kisebb skandináv szigetet.'],
      },
      absurdist: {
        en: ['Your phone quietly plays a tiny violin when you open the chart.'],
        hu: ['A telefonod halkan eljátszik egy kis hegedűszólót a grafikon láttán.'],
      },
    },
    choices: [
      {
        id: 'cancel_extras',
        label: { en: 'Cancel 2 unused subscriptions & tidy budget', hu: 'Mondj le 2 felesleges előfizetést' },
        reaction: {
          sitcom: { en: ['Ooh, found surprise spare cash!'], hu: ['Hoppa, előkerült egy kis extra pénz!'] },
          spicy: { en: ['Financial glow-up achieved.'], hu: ['Pénzügyi újjászületés!'] },
          absurdist: { en: ['SPREADSHEET ELF APPROVES!'], hu: ['AZ EXCEL MANÓ TAPSOL!'] },
        },
        effects: { budgetDelta: 60, debtDelta: -30 },
      },
      {
        id: 'close_app',
        label: { en: 'Close app, brew tea, look in January', hu: 'Zárd be az appot, főzz teát, ráér januárban' },
        reaction: {
          sitcom: { en: ['Future You gets a gentle memo.'], hu: ['A Jövőbeli Éned kapott egy kedves cetlit.'] },
          spicy: { en: ['Denial is free shipping.'], hu: ['A tagadás ingyen házhoz megy.'] },
          absurdist: { en: ['APP BANISHED TO 2027!'], hu: ['APP SZÁMŰZVE 2027-BE!'] },
        },
        effects: { sanityDelta: 2, batteryAllDelta: 25 },
      },
    ],
  },
  {
    id: 'stranger_umbrella',
    category: 'cute',
    icon: '☂️',
    title: { en: 'Umbrella in the Sleet', hu: 'Esernyő a Havas Esőben' },
    prompt: {
      sitcom: {
        en: ['An elderly shopper drops their groceries in icy slush while everyone hurries past.'],
        hu: ['Egy idős vásárlónak kiesik a szatyrából pár dolog a latyakba, és mindenki rohan tovább.'],
      },
      spicy: {
        en: ['It’s freezing and you’re late—yet you know you’re going to help anyway.'],
        hu: ['Fagyos idő van és sietsz — mégis tudod, hogy úgyis megállsz segíteni.'],
      },
      absurdist: {
        en: ['A stray beam of golden storybook light shines onto three rolling tangerines.'],
        hu: ['Egy mesebeli arany fénysugár esik három elgurult mandarinra.'],
      },
    },
    choices: [
      {
        id: 'stop_help',
        label: { en: 'Hold your umbrella & gather every orange', hu: 'Tartsd az esernyőt és szedd össze a mandarinokat' },
        reaction: {
          sitcom: { en: ['Their smile made the whole evening warm.'], hu: ['A mosolyuk felmelegítette az egész estét.'] },
          spicy: { en: ['Faith in humanity temporarily restored.'], hu: ['Az emberiségbe vetett hit ideiglenesen helyreállt.'] },
          absurdist: { en: ['KINDNESS CRIT: +25 SPIRIT!'], hu: ['JÓSÁG-KRIT: +25 LÉLEK!'] },
        },
        effects: { spiritDelta: 25, sanityDelta: 2 },
      },
      {
        id: 'share_hot_tea',
        label: { en: 'Also grab them a warm cup (-10€)', hu: 'Hozz nekik egy meleg italt is (-10€)' },
        reaction: {
          sitcom: { en: ['Two smiles for the price of one cup!'], hu: ['Két mosoly egy pohár áráért!'] },
          spicy: { en: ['Karma is definitely paying dividends.'], hu: ['A karma most osztalékot fizet.'] },
          absurdist: { en: ['CAROLERS INSPIRED TO APPEAR!'], hu: ['BETLEHEMEZŐK JÖNNEK!'] },
        },
        effects: { budgetDelta: -10, spiritDelta: 20, spawnWalkerNextWave: 'carolers' },
      },
    ],
  },
  {
    id: 'uncle_bela_lecture',
    category: 'social',
    icon: '🍷',
    title: { en: 'Uncle Béla’s Economics Lecture', hu: 'Béla Bácsi Közgazdasági Előadása' },
    prompt: {
      sitcom: {
        en: ['After two mugs of forralt bor, Uncle Béla wants to explain global shipping chains.'],
        hu: ['Két bögre forralt bor után Béla bácsi el akarja magyarázni a globális logisztikát.'],
      },
      spicy: {
        en: ['He has zero slides, 100% certainty, and trapped you beside the coat rack.'],
        hu: ['Nulla diája van, 100% magabiztossága, és sarokba szorított a fogasnál.'],
      },
      absurdist: {
        en: ['Uncle Béla summons invisible bar charts made of clove steam.'],
        hu: ['Béla bácsi szegfűszeggőzből rajzol oszlopdiagramot a levegőbe.'],
      },
    },
    choices: [
      {
        id: 'smile_nod',
        label: { en: 'Smile, nod, and refill his mug', hu: 'Mosolyogj, bólogass, tölts még neki' },
        reaction: {
          sitcom: { en: ['He’s actually happy someone listened!'], hu: ['Igazából nagyon boldog, hogy meghallgatták!'] },
          spicy: { en: ['Small price for peace and a secret tip.'], hu: ['Kis ár a békéért — és kaptál egy jó tippet!'] },
          absurdist: { en: ['UNCLE BUFF: +35€ MYSTERY TIP!'], hu: ['BÁCSI-BÓNUSZ: +35€ TIPP!'] },
        },
        effects: { budgetDelta: 35, batteryAllDelta: -15 },
      },
      {
        id: 'redirect_music',
        label: { en: 'Ask him about his favorite childhood song', hu: 'Kérdezd meg a kedvenc gyerekkori daláról' },
        reaction: {
          sitcom: { en: ['Turned into the sweetest story of the night!'], hu: ['Az este legédesebb története lett belőle!'] },
          spicy: { en: ['Emotional pivot succeeded!'], hu: ['Érzelmi témaváltás sikeres!'] },
          absurdist: { en: ['NOSTALGIA SHIELD DEPLOYED!'], hu: ['NOSZTALGIAPAJZS AKTIVÁLVA!'] },
        },
        effects: { sanityDelta: 1, spiritDelta: 16, batteryAllDelta: 15 },
      },
    ],
  },
  {
    id: 'last_cinnamon',
    category: 'culinary',
    icon: '☕',
    title: { en: 'Last Cinnamon Syrup Bottle', hu: 'Az Utolsó Fahéjszirup' },
    prompt: {
      sitcom: {
        en: ['You reach for the last bottle of winter syrup at the exact same moment as a tired parent.'],
        hu: ['Pont egyszerre nyúltok egy fáradt szülővel az utolsó üveg fahéjszirupért.'],
      },
      spicy: {
        en: ['Their eyebags have eyebags. Yours do too.'],
        hu: ['A szemük alatti karikáknak is karikájuk van. A tieidnek is.'],
      },
      absurdist: {
        en: ['The glass bottle hums softly like an ancient relic.'],
        hu: ['Az üveg halkan zúg, mint egy ősi varázstárgy.'],
      },
    },
    choices: [
      {
        id: 'let_them_have',
        label: { en: 'Let them have it with a warm wink', hu: 'Add át nekik egy barátságos kacsintással' },
        reaction: {
          sitcom: { en: ['You genuinely saved their whole evening!'], hu: ['Tényleg megmentetted az egész estéjüket!'] },
          spicy: { en: ['Karma balance just jumped.'], hu: ['A karma-egyenleged kilőtt.'] },
          absurdist: { en: ['WHOLESOME LEGEND STATUS!'], hu: ['JÓSÁG-LEGENDA RANG!'] },
        },
        effects: { spiritDelta: 22, reduceMiracleCooldowns: 8 },
      },
      {
        id: 'keep_it',
        label: { en: 'Keep it for your home towers', hu: 'Tartsd meg az otthoni tornyaidnak' },
        reaction: {
          sitcom: { en: ['Everything smells wonderful!'], hu: ['Mindennek csodás illata lett!'] },
          spicy: { en: ['Self-care sometimes says "mine."'], hu: ['Az öngondoskodás néha azt mondja: „enyém.”'] },
          absurdist: { en: ['CINNAMON OVERDRIVE!'], hu: ['FAHÉJ-TÚLTÖLTÉS!'] },
        },
        effects: { batteryAllDelta: 45, fireRateBoostNextWave: 0.15 },
      },
    ],
  },
  {
    id: 'magical_snowfall',
    category: 'cute',
    icon: '❄️',
    title: { en: 'First Real Quiet Snowfall', hu: 'Az Első Igazi Csendes Havazás' },
    prompt: {
      sitcom: {
        en: ['For one sudden minute, the noise fades and big soft snowflakes drift through the lamplight.'],
        hu: ['Egy hirtelen percre elcsendesedik minden, és puha hópelyhek szállnak a lámpafényben.'],
      },
      spicy: {
        en: ['No notifications. No jingles. Just winter doing its actual job nicely.'],
        hu: ['Nulla értesítés. Nulla plázadal. Csak a tél, ahogy igazán szép.'],
      },
      absurdist: {
        en: ['Time gently hits pause to let you appreciate sparkly sky-confetti.'],
        hu: ['Az idő halkan szünetet tart a csillogó égi konfetti miatt.'],
      },
    },
    choices: [
      {
        id: 'breathe_in',
        label: { en: 'Take 10 slow breaths & soak it in', hu: 'Vegyél 10 lassú levegőt és élvezd ki' },
        reaction: {
          sitcom: { en: ['Everything feels lighter.'], hu: ['Minden könnyebbnek tűnik.'] },
          spicy: { en: ['Cortisol just plummeted.'], hu: ['A stresszhormonod zuhanórepülésben!'] },
          absurdist: { en: ['SERENITY AURA +MAX!'], hu: ['NYUGALOM-AURA: MAX!'] },
        },
        effects: { sanityDelta: 2, spiritDelta: 18, batteryAllDelta: 30 },
      },
      {
        id: 'snowball_smile',
        label: { en: 'Rally the crew with playful energy!', hu: 'Dobd fel a csapatot egy hógolyó-poénnal!' },
        reaction: {
          sitcom: { en: ['Laughter echoing down the street!'], hu: ['Nevetés visszhangzik végig az utcán!'] },
          spicy: { en: ['Fun without a calendar invite.'], hu: ['Jókedv naptármeghívó nélkül!'] },
          absurdist: { en: ['TURBO JOY ENGAGED!'], hu: ['TURBÓ ÖRÖM BEKAPCSOLVA!'] },
        },
        effects: { fireRateBoostNextWave: 0.3, reduceMiracleCooldowns: 6 },
      },
    ],
  },
  {
    id: 'cat_baubles',
    category: 'psychological',
    icon: '🐈',
    title: { en: 'Cat vs. Bottom Baubles', hu: 'Macska vs. Alsó Gömbök' },
    prompt: {
      sitcom: {
        en: ['You hear a single suspicious *clink* from the living room tree.'],
        hu: ['Egyetlen gyanús *csörrenést* hallasz a nappali karácsonyfa felől.'],
      },
      spicy: {
        en: ['The cat makes direct eye contact while slowly sliding a glass ornament toward the edge.'],
        hu: ['A macska a szemedbe néz, miközben lassan tolja le az üveggömböt az ágról.'],
      },
      absurdist: {
        en: ['Sir Whiskers has entered tactical gravity-testing mode.'],
        hu: ['Bajusz Lovag taktikai gravitáció-teszt üzemmódba lépett.'],
      },
    },
    choices: [
      {
        id: 'plastic_bottom',
        label: { en: 'Move all breakables up & put plush toys low', hu: 'Tedd fel a törékenyeket, alulra jöhet plüss' },
        reaction: {
          sitcom: { en: ['Crisis solved—tree stays cute!'], hu: ['Krízis megoldva — a fa cuki marad!'] },
          spicy: { en: ['Coexistence via physics.'], hu: ['Békés együttélés fizika által.'] },
          absurdist: { en: ['BAUBLE DEFENSE UPGRADED!'], hu: ['GÖMBVÉDELEM FEJLESZTVE!'] },
        },
        effects: { batteryAllDelta: 20, sanityDelta: 1 },
      },
      {
        id: 'buy_bell',
        label: { en: 'Give the cat its own cardboard box fort', hu: 'Adj a macskának saját kartondoboz-várat' },
        reaction: {
          sitcom: { en: ['Best gift of the whole season.'], hu: ['Az év legjobb ajándéka!'] },
          spicy: { en: ['€0 entertainment beats every toy.'], hu: ['Az ingyen doboz ver minden játékot.'] },
          absurdist: { en: ['BOX KINGDOM ESTABLISHED!'], hu: ['DOBOZKIRÁLYSÁG LÉTREJÖTT!'] },
        },
        effects: { budgetDelta: 20, spiritDelta: 14 },
      },
    ],
  },
  {
    id: 'group_chat_147',
    category: 'psychological',
    icon: '💬',
    title: { en: '147 Unread Family Messages', hu: '147 Olvasatlan Családi Üzenet' },
    prompt: {
      sitcom: {
        en: ['Your phone vibrates nonstop: seating plans, food allergies, and three competing start times.'],
        hu: ['A telefonod folyamatosan rezeg: ülésrend, allergiák és három különböző kezdési időpont.'],
      },
      spicy: {
        en: ['Someone just added two thumbs-up stickers to a four-paragraph passive-aggressive poll.'],
        hu: ['Valaki két lájkmatricát küldött egy négybekezdéses passzív-agresszív szavazásra.'],
      },
      absurdist: {
        en: ['The group chat has achieved escape velocity and is visible from space.'],
        hu: ['A csoportos chat elérte a szökési sebességet.'],
      },
    },
    choices: [
      {
        id: 'mute_2h',
        label: { en: 'Mute chat for 2 hours & protect your peace', hu: 'Némítsd 2 órára és őrizd a nyugalmad' },
        reaction: {
          sitcom: { en: ['Everything will still be there later!'], hu: ['Később is ugyanúgy ott lesz!'] },
          spicy: { en: ['Sweetest button on any smartphone.'], hu: ['A legjobb gomb minden telefonon.'] },
          absurdist: { en: ['SILENCE BARRIER ENGAGED!'], hu: ['CSENDPAJZS BEKAPCSOLVA!'] },
        },
        effects: { sanityDelta: 2, batteryAllDelta: 30 },
      },
      {
        id: 'make_decision',
        label: { en: 'Post ONE calm final schedule & close it', hu: 'Küldj EGY tiszta menetrendet és zárd le' },
        reaction: {
          sitcom: { en: ['Everyone secretly wanted someone to decide!'], hu: ['Titokban mindenki arra várt, hogy valaki döntsön!'] },
          spicy: { en: ['Executive holiday leadership.'], hu: ['Ünnepi válságmenedzsment.'] },
          absurdist: { en: ['CHAOS ORGANIZED: +20% RATE!'], hu: ['KÁOSZ RENDEZVE: +20% TEMPÓ!'] },
        },
        effects: { fireRateBoostNextWave: 0.2, spiritDelta: 12 },
      },
    ],
  },
  {
    id: 'lucky_sweep_button',
    category: 'economic',
    icon: '🎩',
    title: { en: 'Lucky Chimney Sweep Encounter', hu: 'Szerencsés Kéményseprő Találkozó' },
    prompt: {
      sitcom: {
        en: ['A cheerful chimney sweep tips his top hat: "Grab a shiny button for New Year’s luck!"'],
        hu: ['Egy vidám kéményseprő megemeli a cilinderét: „Fogd meg a gombot újévi szerencséért!”'],
      },
      spicy: {
        en: ['Honestly, a gold button has a better ROI than half the sales in this mall.'],
        hu: ['Őszintén, ez az aranygomb többet ér, mint a pláza fele „akciója”.'],
      },
      absurdist: {
        en: ['A tiny cloud of prosperous sparkle-soot drifts toward your wallet.'],
        hu: ['Bőség-csillámkorom lebeg a pénztárcád felé.'],
      },
    },
    choices: [
      {
        id: 'touch_button',
        label: { en: 'Touch the button & invite him on the path!', hu: 'Fogd meg a gombot és hívd el az útra!' },
        reaction: {
          sitcom: { en: ['Good fortune incoming next wave!'], hu: ['Szerencse érkezik a következő hullámban!'] },
          spicy: { en: ['Debt relief & vibes!'], hu: ['Kamatkedvezmény és jókedv!'] },
          absurdist: { en: ['MAXIMUM LUCK SUMMONED!'], hu: ['MAX SZERENCSE MEGIDÉZVE!'] },
        },
        effects: { debtDelta: -30, spiritDelta: 14, spawnWalkerNextWave: 'chimney_sweep' },
      },
      {
        id: 'quick_tip',
        label: { en: 'Trade a smile for instant lucky cash (+55€)', hu: 'Mosolyért azonnali szerencsepénz (+55€)' },
        reaction: {
          sitcom: { en: ['Just what the budget needed!'], hu: ['Pont erre volt szüksége a keretnek!'] },
          spicy: { en: ['Liquid luck deposited.'], hu: ['Szerencse jóváírva!'] },
          absurdist: { en: ['SOOT-COIN JACKPOT!'], hu: ['KOROM-ÉRME JACKPOT!'] },
        },
        effects: { budgetDelta: 55, spiritDelta: 8 },
      },
    ],
  },
];
