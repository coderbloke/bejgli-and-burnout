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
