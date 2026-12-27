import type { DilemmaCardDef } from '../types/game';

export const DILEMMA_CARDS: DilemmaCardDef[] = [
  {
    id: 'cracked_bejgli',
    category: 'culinary',
    icon: '🥖',
    title: { en: 'The Bejgli Cracked!', hu: 'Megrepedt a Bejgli!' },
    prompt: {
      sitcom: {
        en: ['You pulled the first mákos bejgli from the oven and it split right down the middle. Hide the crack, rebake, or eat it now?'],
        hu: ['Kivetted az első mákos bejglit a sütőből, és pont középen szétrepedt. Eltakarod, újrasütöd, vagy rögtön megeszed?'],
      },
      spicy: {
        en: ['Your first mákos bejgli just cracked wide open in the oven, and it feels like a personal attack on your adulthood. Cover it up, spend €35 to rebake, or devour the evidence?'],
        hu: ['Az első mákos bejglid látványosan szétrepedt a sütőben — igazi felnőtt-kudarc. Porcukorral takarod, újrasütöd 35€-ból, vagy gyorsan megeszed a bizonyítékot?'],
      },
      absurdist: {
        en: ['ALERT: Your mákos bejgli just cracked open a glowing poppy-seed canyon straight out of the oven! Camouflage it with sugar, bake an emergency backup roll, or eat the anomaly?'],
        hu: ['RIADÓ: A mákos bejglid egy fénylő, illatos mák-kanyont nyitott a tepsin! Álcázod porcukorral, sütsz egy tartalék rudat, vagy eltünteted a bizonyítékot a gyomrodban?'],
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
        en: ['At dinner, Aunt Ilona leans in with a wine glass: "So… still single, or is there news?"'],
        hu: ['Vacsoránál Ilonka néni közelebb hajol egy pohár borral: „Na és… még mindig nincs senki?”'],
      },
      spicy: {
        en: ['Aunt Ilona waited exactly 11 minutes after hello to ask in front of everyone why you are still single.'],
        hu: ['Ilonka néni pontosan 11 percet várt a szia után, hogy mindenki előtt megkérdezze, miért nincs még mindig párod.'],
      },
      absurdist: {
        en: ['An interrogation spotlight clicks on above the potato salad as Aunt Ilona loudly asks: "STILL SINGLE?"'],
        hu: ['Kihallgató reflektor gyullad ki a krumplisaláta felett, és Ilonka néni fennhangon kérdezi: „MÉG MINDIG EGYEDÜL VAGY?”'],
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
        en: ['A tiny fluffy stray puppy is shivering beside the Advent chestnut stand, staring right at you.'],
        hu: ['Egy pici, bozontos kóbor kiskutya didereg a sültgesztenyés bódé mellett, és könyörögve rád néz.'],
      },
      spicy: {
        en: ['A lost freezing puppy is shivering at the market. Your budget says "NO," but your melting heart wants to wrap it in your scarf or call rescue.'],
        hu: ['Egy didergő, elveszett kiskutya reszket a piacon. A költségvetésed azt mondja „NE”, de a szíved odaadná a sálad — vagy hívod az állatmentőket?'],
      },
      absurdist: {
        en: ['A tiny shivering fluff-puppy orb beside the chestnut stand just locked onto your heartstrings with puppy eyes!'],
        hu: ['Egy apró, didergő kiskutya-szőrgombóc a gesztenyés mellett épp kutyaszemekkel célba vette a szívedet!'],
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
        en: ['The Secret Santa limit was €10… yet someone just unwrapped a gleaming espresso maker while you brought a €10 scented candle.'],
        hu: ['A Titkos Mikulás limit 10€ volt… valaki mégis egy csillogó eszpresszógépet bontott ki, te meg egy 10€-s gyertyát hoztál.'],
      },
      spicy: {
        en: ['Everyone agreed on a €10 Secret Santa cap, someone broke it with an espresso machine, and now your €9.99 cinnamon candle looks like an apology.'],
        hu: ['Mindenki 10€-s Titkos Mikulás keretben egyezett meg, valaki mégis kávéfőzőt adott — a 9,99€-s gyertyád most kínosan szerénynek tűnik.'],
      },
      absurdist: {
        en: ['An unauthorized €10 Secret Santa espresso machine just broke retail physics next to your humble €10 scented candle!'],
        hu: ['Egy illegális eszpresszógép megszegte a 10€-s Titkos Mikulás fizikáját pont a szerény kis illatgyertyád mellett!'],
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
        en: ['You put the fairy lights away "neatly" last year. Now they form a basketball-sized tangled knot.'],
        hu: ['Tavaly „szépen” elraktad a fényfüzért. Most egy kosárlabda méretű gubanc lett belőle.'],
      },
      spicy: {
        en: ['Time is a flat circle, and so are your Christmas fairy lights—frozen in an impossible knot since 2016. Untangle or buy a new box?'],
        hu: ['Az idő körbejár, akárcsak a karácsonyi fényfüzéred — 2016 óta kibogozhatatlan csomóban. Kibogozod vagy veszel egy újat?'],
      },
      absurdist: {
        en: ['Your stored fairy lights have mutated into a non-Euclidean knot whispering in Morse code! Untangle it with cocoa or buy a fresh set?'],
        hu: ['A fényfüzéred egy nem-euklideszi csomóvá mutálódott, ami morzejeleket suttog! Kibogozod kakaóval vagy veszel egy újat?'],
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
        en: ['SMS: "Your parcel arrives between 08:00 and 19:00." Now it is sitting at the parcel locker in freezing slush.'],
        hu: ['SMS: „Csomagja 8:00 és 19:00 között érkezik.” Végül a fagyos csomagautomatánál kötött ki.'],
      },
      spicy: {
        en: ['You waited on the couch 9 hours for a parcel and still got "Sorry we missed you — pick it up at the locker in the slush!"'],
        hu: ['9 óráig vártál a futárra otthon, mégis megjött az SMS: „Nem találtuk otthon, vegye át a latyakban a csomagautomatából!”'],
      },
      absurdist: {
        en: ['Your holiday parcel teleported straight into the slush-covered outdoor locker between Budapest and Mars! Run for it or summon Mikulás’s helper?'],
        hu: ['A karácsonyi csomagod a latyakos kültéri automatába teleportált! Kifutsz érte, vagy hívod a Mikulás gyors segédjét?'],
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
        en: ['Two relatives are fiercely debating whether poppy-seed (mákos) or walnut (diós) bejgli is the one true king.'],
        hu: ['Két rokon vérre menően vitatkozik, hogy a mákos vagy a diós bejgli az egyetlen igazi király.'],
      },
      spicy: {
        en: ['The annual mákos vs. diós bejgli civil war has survived three economic crises and zero compromises. Pick a side or serve both!'],
        hu: ['Az éves mákos vs. diós bejgli polgárháború túlélt három válságot és nulla kompromisszumot. Melléállsz valamelyikhez, vagy mindkettőt tálalod?'],
      },
      absurdist: {
        en: ['Poppy seeds (mákos) and walnuts (diós) have declared rival bejgli micronations on your tablecloth! Whose banner do you raise?'],
        hu: ['A mák és a dió rivális bejgli-államokat kiáltott ki az abroszon! Melyik zászlót emeled fel — vagy jöhet a dupla szelet béke?'],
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
        en: ['At the office holiday party, HR hands you a karaoke mic: "Come on, sing a duet for team spirit!"'],
        hu: ['A céges bulin a HR a kezedbe nyomja a karaoke mikrofont: „Gyerünk, egy duett a csapatszellemért!”'],
      },
      spicy: {
        en: ['Nothing says "unpaid overtime" like HR forcing you to karaoke Last Christmas beside the CFO. Belt it out or slip outside?'],
        hu: ['Semmi sem üvölti úgy, hogy „ingyen túlóra”, mint amikor a HR karaoke-duettre kényszerít a főnökkel. Bevállalod vagy kisétálsz 5 percre?'],
      },
      absurdist: {
        en: ['The corporate karaoke machine hungers for your awkward holiday duet! Feed it fearless falsetto or vanish for quiet air?'],
        hu: ['A céges karaoke gép kínos ünnepi duettre szomjazik! Megtámadod bátor hamissággal, vagy kiszöksz 5 perc csendért?'],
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
        en: ['Grandma quietly presses a folded bill into your hand beside her fresh bejgli tray: "Don’t tell your mother."'],
        hu: ['Nagyi titokban a kezedbe nyom egy összehajtott bankjegyet a friss bejgli tálcája mellett: „Anyádnak ne szólj!”'],
      },
      spicy: {
        en: ['Grandma is running a zero-interest shadow bank out of her coat pocket—and asks you to help carry her fresh bejgli tray.'],
        hu: ['Nagyi kamatmentes titkos bankot üzemeltet a kabátzsebéből, miközben egy nehéz tálca friss bejglit egyensúlyoz.'],
      },
      absurdist: {
        en: ['A legendary secret cash envelope just materialized from Grandma’s winter mitten right beside her steaming bejgli tray!'],
        hu: ['Egy legendás titkos pénzes boríték bukkant elő Nagyi kesztyűjéből pont a gőzölgő bejgli-tálcája mellett!'],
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
        en: ['At the Christmas market, a vendor sells an €18 wooden spoon claiming it holds "winter wisdom."'],
        hu: ['Az adventi vásárban egy árus 18 euróért árul egy fakanalat, állítva, hogy „téli bölcsességet” őriz.'],
      },
      spicy: {
        en: ['A market vendor wants €18 for a literally plain carved wooden spoon—yet somehow you are tempted. Walk away or buy it?'],
        hu: ['Az árus 18€-t kér egy tök sima faragott fakanálért — és mégis megkísért. Továbbmész vagy megveszed?'],
      },
      absurdist: {
        en: ['An €18 wooden spoon on the market table is glowing with questionable cottagecore magic! Resist or equip it?'],
        hu: ['Egy 18€-s fakanál gyanús kézműves varázsfénnyel ragyog a standon! Ellenállsz vagy felszereled?'],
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
        en: ['Your neighbor inflated a glowing 4-meter Santa that shines straight into your bedroom window all night.'],
        hu: ['A szomszéd felfújt egy 4 méteres világító Mikulást, ami egész éjjel pont a hálószobádba világít.'],
      },
      spicy: {
        en: ['It’s 2:00 AM and your neighbor’s 4-meter glowing inflatable Santa turned your bedroom into a Lapland airport runway.'],
        hu: ['Hajnali kettő van, a szomszéd 4 méteres felfújható Mikulása pedig lappföldi kifutópályává alakította a hálószobádat.'],
      },
      absurdist: {
        en: ['A 4-meter glowing inflatable Santa in the neighbor’s yard is nodding straight into your window to assert dominance!'],
        hu: ['A szomszéd kertjében egy 4 méteres világító felfújható Mikulás lassan bólogatva bámul be az ablakodon!'],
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
        en: ['At midnight you lie awake wondering if every gift, meal, and message was "good enough" for everyone.'],
        hu: ['Éjfélkor ébren fekve azon rágódsz, hogy minden ajándék, étel és üzenet elég jó lett-e.'],
      },
      spicy: {
        en: ['Your brain refuses to sleep, replaying every awkward December moment and whispering "you didn’t do enough." Kindness or action list?'],
        hu: ['Az agyad nem enged aludni: 4K-ban játssza vissza minden kínos pillanatod, és azt suttogja, „kevés voltál.” Öngondoskodás vagy teendőlista?'],
      },
      absurdist: {
        en: ['Three midnight worry-goblins just opened a performance review inside your pillow asking if you did enough!'],
        hu: ['Három éjféli aggódó manó nyitott egy évértékelőt a párnádban: „Biztosan eleget tettél?”'],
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
        en: ['Halfway through wrapping gifts, your scissors vanish into thin air—even though you held them 4 seconds ago!'],
        hu: ['Ajándékcsomagolás közben nyom nélkül eltűnt az ollód — pedig 4 másodperce még a kezedben volt!'],
      },
      spicy: {
        en: ['Tape is stuck to your elbow, wrapping paper is ripping, and your scissors vanished into another dimension.'],
        hu: ['A cellux a könyöködre ragadt, a csomagolópapír szakad, az ollód meg egyszerűen felszívódott.'],
      },
      absurdist: {
        en: ['Your gift-wrapping scissors just joined the mythical Lost Sock Council right before the last box!'],
        hu: ['A csomagoló-ollód épp csatlakozott az Elveszett Zoknik Tanácsához az utolsó doboz előtt!'],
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
        en: ['Someone left tiny muddy boots in the window for Mikulás—hoping for chocolate and mandarins, not a virgács!'],
        hu: ['Valaki sáros kiscsizmát tett az ablakba Mikulásnak — csokit és mandarint remél, nem virgácsot!'],
      },
      spicy: {
        en: ['The kids forgot to clean their muddy boots before Mikulás Night, so guess who’s stuck scrubbing or buying extra chocolate.'],
        hu: ['A gyerekek elfelejtették kipucolni a sáros csizmájukat Mikulásra — na találj ki, kire marad a suvickolás vagy a dupla csoki!'],
      },
      absurdist: {
        en: ['Two tiny muddy Mikulás boots are vibrating eagerly by the window, demanding either shine polish or emergency chocolate!'],
        hu: ['Két apró sáros Mikulás-csizma izgatottan rezeg az ablakban: vagy csizmafényt, vagy dupla csokit követel!'],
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
        en: ['You finally open your bank app to check December spending—it’s surprisingly "festive."'],
        hu: ['Végre megnyitod a banki appod a decemberi kiadások miatt — meglepően „ünnepi” a grafikon.'],
      },
      spicy: {
        en: ['You bravely opened your bank app: daily "little treats" now cost as much as an island. Audit your subscriptions or close the app till January?'],
        hu: ['Bátran megnyitottad a banki appot: a napi „kis jutalmakból” kijönne egy kis sziget. Lemondasz 2 előfizetést vagy bezárod januárig?'],
      },
      absurdist: {
        en: ['Your bank app just played a dramatic violin solo when displaying your holiday chart! Fix your budget or exile the app to 2027?'],
        hu: ['A banki appod drámai hegedűszólót játszott a karácsonyi költéseid láttán! Rendbe teszed vagy száműzöd 2027-be?'],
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
        en: ['An elderly shopper drops their groceries and rolling tangerines into freezing sleet while everyone rushes past.'],
        hu: ['Egy idős vásárlónak a fagyos latyakba esnek a csomagjai és a mandarinjai, miközben mindenki sietve továbbmegy.'],
      },
      spicy: {
        en: ['An older stranger just spilled their bag of groceries and oranges in freezing sleet. You’re late and frozen—stop with your umbrella anyway?'],
        hu: ['Egy idős idegen épp a havas esőben szórta szét a szatyrát és a mandarinjait. Fázol és késésben vagy — megállsz segíteni az esernyőddel?'],
      },
      absurdist: {
        en: ['A beam of golden storybook light shines onto an elderly shopper’s spilled tangerines rolling through freezing sleet! Hold your umbrella or buy them hot tea too?'],
        hu: ['Mesebeli arany fénysugár világítja meg egy idős vásárló havas esőben szétgurult mandarinjait! Fölé tartod az esernyőd, vagy veszel neki forró teát is?'],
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
        en: ['After two mugs of forralt bor, Uncle Béla wants to explain global economics to you by the coat rack.'],
        hu: ['Két bögre forralt bor után Béla bácsi el akarja magyarázni neked a világgazdaságot a fogas mellett.'],
      },
      spicy: {
        en: ['Two mulled wines deep, Uncle Béla trapped you by the coat rack for an unrequested lecture on global shipping chains.'],
        hu: ['Két forralt bor után Béla bácsi sarokba szorított a fogasnál egy kéretlen előadással a globális logisztikáról.'],
      },
      absurdist: {
        en: ['Uncle Béla summons glowing clove-steam bar charts to lecture you on world economics beside the coat rack!'],
        hu: ['Béla bácsi szegfűszeggőzből rajzol oszlopdiagramot a fogasnál, hogy megtanítson a világgazdaságra!'],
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
        en: ['You reach for the very last bottle of cinnamon syrup at the exact same moment as an exhausted parent.'],
        hu: ['Pont egyszerre nyúltok egy kimerült szülővel az utolsó üveg fahéjszirupért.'],
      },
      spicy: {
        en: ['You and an exhausted parent with eyebags on their eyebags both grabbed the last bottle of cinnamon syrup. Who gets it?'],
        hu: ['Te és egy halálosan fáradt szülő egyszerre kaptátok el az utolsó üveg fahéjszirupot. Kinek marad?'],
      },
      absurdist: {
        en: ['The last glowing bottle of cinnamon syrup sits between you and an exhausted parent like a legendary relic!'],
        hu: ['Az utolsó fénylő fahéjszirup közötted és egy fáradt szülő között lebeg, mint egy legendás ereklye!'],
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
        en: ['For one sudden minute, the noise fades and big soft snowflakes drift silently through the lamplight.'],
        hu: ['Egy hirtelen percre elcsendesedik minden, és puha hópelyhek szállnak hangtalanul a lámpafényben.'],
      },
      spicy: {
        en: ['Outside, real quiet snowfall just stopped the noise—no notifications, no jingles. Breathe it in or hype up the crew?'],
        hu: ['Kint elkezdett csendben havazni — nulla értesítés, nulla plázazene. Kiélvezed a csendet, vagy feldobod a csapatot?'],
      },
      absurdist: {
        en: ['Time gently paused so sparkling sky-confetti snow can drift down in total silence! Rest or launch a joyful snowball rally?'],
        hu: ['Az idő szünetet tartott a csillogó havazás miatt! Pihensz egyet, vagy vidám hógolyó-lendülettel indítasz?'],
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
        en: ['You hear a suspicious *clink*—the cat is swatting at the bottom glass baubles on your Christmas tree!'],
        hu: ['Egy gyanús *csörrenés*: a macskád épp a karácsonyfa alsó üveggömbjeivel játszik!'],
      },
      spicy: {
        en: ['Your cat maintains unbroken eye contact while slowly sliding a fragile glass ornament off the bottom branch.'],
        hu: ['A macskád a szemedbe néz, miközben lassan tolja le a törékeny üveggömböt az alsó ágról.'],
      },
      absurdist: {
        en: ['Sir Whiskers has entered tactical gravity-testing mode on your bottom Christmas baubles! Relocate them or deploy a cardboard box fort?'],
        hu: ['Bajusz Lovag taktikai gravitáció-teszt üzemmódba lépett a fa alsó gömbjeinél! Átrendezed vagy kap egy kartondobozt?'],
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
        en: ['The family group chat exploded with 147 messages about seating plans, allergies, and three competing arrival times.'],
        hu: ['A családi csoportos chat felrobbant 147 üzenettel az ülésrendről, allergiákról és három különböző érkezési időről.'],
      },
      spicy: {
        en: ['147 unread family group-chat messages, plus someone just sent two thumbs-up stickers on a passive-aggressive dinner poll.'],
        hu: ['147 olvasatlan üzenet a családi chatben, és valaki két lájkmatricát küldött egy passzív-agresszív vacsora-szavazásra.'],
      },
      absurdist: {
        en: ['The 147-message family group chat just reached orbit! Mute it for 2 hours or drop ONE decisive schedule?'],
        hu: ['A 147 üzenetes családi chat Föld körüli pályára állt! Némítod 2 órára vagy küldesz EGY végső menetrendet?'],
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
        en: ['A cheerful chimney sweep tips his top hat: "Touch a shiny gold button for New Year’s luck!"'],
        hu: ['Egy vidám kéményseprő megemeli a cilinderét: „Fogd meg a fényes aranygombot újévi szerencséért!”'],
      },
      spicy: {
        en: ['A chimney sweep offers you a lucky gold button to cut bad luck and debt. Better ROI than half the sales in town!'],
        hu: ['Egy kéményseprő felajánlja a szerencsés aranygombját, hogy csökkenjen a tartozásod. Jobb befektetés, mint a fél pláza!'],
      },
      absurdist: {
        en: ['A top-hatted chimney sweep surrounded by sparkle-soot offers his golden luck button! Invite him onto the road or trade a smile for +55€?'],
        hu: ['Egy csillámkoromban úszó cilinderes kéményseprő kínálja az arany szerencsegombját! Hívod az útra, vagy +55€ szerencsepénzt kérsz?'],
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
