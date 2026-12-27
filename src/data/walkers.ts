import type { WalkerDef, WalkerType } from '../types/game';

export const WALKER_ORDER: WalkerType[] = [
  'stray_puppy',
  'carolers',
  'grandma_bejgli',
  'mikulas_helper',
  'chimney_sweep',
];

export const WALKER_DEFS: Record<WalkerType, WalkerDef> = {
  stray_puppy: {
    type: 'stray_puppy',
    name: { en: 'Shivering Snow Puppy', hu: 'Didergő Hókölyök' },
    description: {
      en: 'A tiny lost puffball wearing a borrowed scarf. Towers never attack him—click 👋 to warm him up!',
      hu: 'Egy picike, elveszett szőrgombóc kölcsönkért sálban. A tornyok sosem bántják — kattints a 👋 jelre!',
    },
    perks: [
      { en: 'Greet: +10✨ Spirit & cures nearest burnout', hu: 'Köszöntés: +10✨ Varázs + gyógyítja a legközelebbi kiégést' },
      { en: 'Safe Arrival: +1❤️ Sanity & +8✨ Spirit', hu: 'Hazaérkezés: +1❤️ Józan Ész és +8✨ Varázs' },
    ],
    icon: '🐾',
    speed: 48,
    maxCheer: 100,
    radius: 15,
    greetReward: {
      spirit: 10,
      cureNearestBurnout: true,
    },
    arrivalReward: {
      sanity: 1,
      spirit: 8,
    },
    greetQuips: {
      sitcom: {
        en: ['*happy tail wag*', 'Thank you for the scarf!'],
        hu: ['*boldog farokcsóva*', 'Köszi a sálat!'],
      },
      spicy: {
        en: ['Better than small talk!', 'Zero unsolicited advice.'],
        hu: ['Jobb, mint a csevegés!', 'Nulla kéretlen tanács.'],
      },
      absurdist: {
        en: ['BORK OF BLESSINGS!', 'Snoot officially booped!'],
        hu: ['ÁLDOTT VAU-VAU!', 'Nózi hivatalosan megpöccintve!'],
      },
    },
    startledQuips: {
      sitcom: {
        en: ['Too noisy here!', '*whimpers softly*'],
        hu: ['Túl nagy a zaj!', '*halk nyüszítés*'],
      },
      spicy: {
        en: ['Mall energy is feral.', 'Hiding behind a wreath!'],
        hu: ['Vad ez a pláza-energia.', 'Bújok a koszorú mögé!'],
      },
      absurdist: {
        en: ['CART ALERT! *yelp*', 'Retreat to snowbank!'],
        hu: ['KOCSIRIADÓ! *nyikk*', 'Vissza a hókupacba!'],
      },
    },
  },

  carolers: {
    type: 'carolers',
    name: { en: 'Village Carolers', hu: 'Falusi Betlehemezők' },
    description: {
      en: 'Cheerful neighbors singing actually pleasant songs (not the mall loop!). They revive tired towers.',
      hu: 'Vidám szomszédok, akik valóban szép dalokat énekelnek (nem a plázazenét!). Minden tornyot felráznak.',
    },
    perks: [
      { en: 'Greet: +35%⚡ Battery & cures ALL burnout', hu: 'Köszöntés: +35%⚡ Akksi és MINDEN kiégést gyógyít' },
      { en: 'Safe Arrival: +12✨ Spirit & +20%⚡ all towers', hu: 'Hazaérkezés: +12✨ Varázs és +20%⚡ mindenkinek' },
    ],
    icon: '🎶',
    speed: 42,
    maxCheer: 100,
    radius: 18,
    greetReward: {
      batteryAll: 35,
      cureAllBurnout: true,
    },
    arrivalReward: {
      spirit: 12,
      batteryAll: 20,
    },
    greetQuips: {
      sitcom: {
        en: ['Peace & cozy nights!', 'We brought extra harmonies!'],
        hu: ['Békés, meghitt estét!', 'Hoztunk extra szólamot is!'],
      },
      spicy: {
        en: ['Not the mall jingle, promise.', 'Free morale refill!'],
        hu: ['Ígérjük, nem a plázadal!', 'Ingyen moráltöltés!'],
      },
      absurdist: {
        en: ['CHORD OF SERENITY!', 'Harmony shields raised!'],
        hu: ['A BÉKE AKKORDJA!', 'Harmóniapajzs aktiválva!'],
      },
    },
    startledQuips: {
      sitcom: {
        en: ['We lost our page!', 'Oh, my scarf!'],
        hu: ['Elveszett a kotta!', 'Jaj, a sálam!'],
      },
      spicy: {
        en: ['Crowd needs decaf.', 'Wrong key, abort!'],
        hu: ['Koffeinmentes kávét nekik.', 'Hamis hang, visszavonulás!'],
      },
      absurdist: {
        en: ['SONGBOOK TURBULENCE!', 'Kazoo emergency!'],
        hu: ['KOTTATURBULENCIA!', 'Kazoo-vészhelyzet!'],
      },
    },
  },

  grandma_bejgli: {
    type: 'grandma_bejgli',
    name: { en: 'Grandma with Fresh Bejgli', hu: 'Nagyi Friss Bejglivel' },
    description: {
      en: 'Carrying warm mákos & diós trays straight to your Sanctuary. Protect her precious crust!',
      hu: 'Meleg mákos és diós tálcákat visz egyenesen az Otthoni Menedékbe. Vigyázz a tésztára!',
    },
    perks: [
      { en: 'Greet: +35€ Budget & +15%⚡ Battery all', hu: 'Köszöntés: +35€ Büdzsé és +15%⚡ mindenkinek' },
      { en: 'Safe Arrival: +2❤️ Sanity & +45€ Budget', hu: 'Hazaérkezés: +2❤️ Józan Ész és +45€ Büdzsé' },
    ],
    icon: '👵',
    speed: 38,
    maxCheer: 100,
    radius: 17,
    greetReward: {
      budget: 35,
      batteryAll: 15,
    },
    arrivalReward: {
      sanity: 2,
      budget: 45,
    },
    greetQuips: {
      sitcom: {
        en: ['You look thin, eat one!', 'Made both mákos & diós!'],
        hu: ['Sovány vagy, egyél még!', 'Mákos is, diós is van!'],
      },
      spicy: {
        en: ['Glove cash included.', 'No diet talk in December.'],
        hu: ['Zsebpénz a kesztyűben.', 'Decemberben nincs diéta.'],
      },
      absurdist: {
        en: ['PASTRY SUPPLY DROP!', 'Smells like pure victory!'],
        hu: ['SÜTI-LÉGIHÍD!', 'Tiszta győzelem-illat!'],
      },
    },
    startledQuips: {
      sitcom: {
        en: ['Careful, it’s still warm!', 'Watch the tray, dear!'],
        hu: ['Vigyázz, még meleg!', 'Ne borítsd ki a tálcát!'],
      },
      spicy: {
        en: ['Kids these days rush…', 'My crust almost cracked!'],
        hu: ['Rohan ez a világ…', 'Majdnem megrepedt a tészta!'],
      },
      absurdist: {
        en: ['PROTECT THE POPPY SEEDS!', 'Apron at 100% alert!'],
        hu: ['VÉDJÉTEK A MÁKOT!', 'Kötény vörös riasztáson!'],
      },
    },
  },

  mikulas_helper: {
    type: 'mikulas_helper',
    name: { en: "Mikulás's Boot Helper", hu: 'Mikulás Csizmapucolója' },
    description: {
      en: 'Quick elf delivering shiny boot polish and szaloncukor. Speeds up Miracle cooldowns!',
      hu: 'Fürge segéd fényes csizmapasztával és szaloncukorral. Gyorsítja a Csodák újratöltését!',
    },
    perks: [
      { en: 'Greet: +45€ Budget & -5s Miracle CDs', hu: 'Köszöntés: +45€ és -5 mp minden Csodán' },
      { en: 'Safe Arrival: +55€ Budget & +10✨ Spirit', hu: 'Hazaérkezés: +55€ és +10✨ Varázs' },
    ],
    icon: '🎅',
    speed: 52,
    maxCheer: 100,
    radius: 16,
    greetReward: {
      budget: 45,
      reduceMiracleCooldowns: 5,
    },
    arrivalReward: {
      budget: 55,
      spirit: 10,
    },
    greetQuips: {
      sitcom: {
        en: ['Shiny boots, nice list!', 'Extra szaloncukor for you!'],
        hu: ['Fényes csizma, jó lista!', 'Extra szaloncukor jár!'],
      },
      spicy: {
        en: ['No virgács this year.', 'Express parcel actually arrived!'],
        hu: ['Idén nincs virgács.', 'Végre megjött a futár!'],
      },
      absurdist: {
        en: ['BOOT POLISH MAXED!', 'Sleigh turbo engaged!'],
        hu: ['CSIZMAFÉNY: MAXIMUM!', 'Szánturbó bekapcsolva!'],
      },
    },
    startledQuips: {
      sitcom: {
        en: ['Whoa, slippery slush!', 'My hat!'],
        hu: ['Hű, csúszik a latyak!', 'A sapkám!'],
      },
      spicy: {
        en: ['Not paid enough for carts.', 'Parcel locker is full!'],
        hu: ['Ezért nem fizetnek eleget.', 'Tele a csomagautomata!'],
      },
      absurdist: {
        en: ['SZALONCUKOR SCATTER!', 'Jingle panic!'],
        hu: ['SZALONCUKOR-RIADÓ!', 'Csengőpánik!'],
      },
    },
  },

  chimney_sweep: {
    type: 'chimney_sweep',
    name: { en: 'Lucky Chimney Sweep', hu: 'Szerencsés Kéményseprő' },
    description: {
      en: 'Central European symbol of New Year’s luck! Touch his shiny gold buttons to cut Credit Card debt.',
      hu: 'Az újévi szerencse jelképe! Érintsd meg a fényes aranygombját, hogy csökkenjen a tartozásod.',
    },
    perks: [
      { en: 'Greet: +30€, -30€ Card Debt & +12✨ Spirit', hu: 'Köszöntés: +30€, -30€ tartozás, +12✨ Varázs' },
      { en: 'Safe Arrival: +75€ Budget & +15✨ Spirit', hu: 'Hazaérkezés: +75€ és +15✨ Varázs' },
    ],
    icon: '🎩',
    speed: 46,
    maxCheer: 100,
    radius: 16,
    greetReward: {
      budget: 30,
      debtDelta: -30,
      spirit: 12,
    },
    arrivalReward: {
      budget: 75,
      spirit: 15,
    },
    greetQuips: {
      sitcom: {
        en: ['Touch a button for luck!', 'Happy New Year ahead!'],
        hu: ['Fogd meg a gombot!', 'Szerencsés új évet előre is!'],
      },
      spicy: {
        en: ['Debt forgiven slightly!', 'Beats a bank promo code.'],
        hu: ['Kicsit csökkent a tartozás!', 'Jobb, mint egy kuponkód.'],
      },
      absurdist: {
        en: ['SOOT OF PROSPERITY!', 'Golden button activated!'],
        hu: ['A BŐSÉG KORMA!', 'Aranygomb aktiválva!'],
      },
    },
    startledQuips: {
      sitcom: {
        en: ['Mind the top hat!', 'Whoa, watch the brush!'],
        hu: ['Vigyázz a cilinderre!', 'Hopp, a kefe!'],
      },
      spicy: {
        en: ['Bad luck for these shoppers.', 'Too much stress soot!'],
        hu: ['Balszerencsés tömeg.', 'Sok a stresszkorom!'],
      },
      absurdist: {
        en: ['LUCKY BRUSH DEFENSIVE!', 'Spinning hat shield!'],
        hu: ['SZERENCSEKEFE-VÉDELEM!', 'Pörgő cilinderpajzs!'],
      },
    },
  },
};
