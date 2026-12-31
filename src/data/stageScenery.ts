import type { StageTheme } from '../types/game';

export type PropKind =
  | 'pine_tree'
  | 'mall_planter'
  | 'mall_bench'
  | 'mall_kiosk'
  | 'atrium_tree'
  | 'lamp_post'
  | 'wood_fence'
  | 'market_chalet'
  | 'village_cottage'
  | 'cubicle'
  | 'office_ficus'
  | 'coffee_station'
  | 'pizza_table'
  | 'locker_bank'
  | 'box_stack'
  | 'wrap_table'
  | 'flour_sack'
  | 'baking_island'
  | 'cooling_rack'
  | 'armchair'
  | 'ornament_box'
  | 'fireplace'
  | 'dinner_table'
  | 'indoor_sofa'
  | 'open_fridge'
  | 'tupperware_stack'
  | 'floor_cushion'
  | 'champagne_booth'
  | 'gift_pile';

export interface StageProp {
  kind: PropKind;
  x: number;
  footY: number;
  scale?: number;
  flip?: boolean;
  label?: string;
}

export interface StageArch {
  x: number;
  y: number;
  width: number;
  kind: 'sale_banner' | 'fairy_garland' | 'party_pennants' | 'tape_banner' | 'szilveszter_arch';
  label?: string;
}

export interface StageBuilding {
  x: number;
  y: number;
  w: number;
  h: number;
  label: string;
  roofColor: string;
  isWindow?: boolean;
}

export interface StageScenery {
  isOutdoor: boolean;
  groundColors: [string, string, string];
  groundPattern:
    | 'mall_terrazzo'
    | 'advent_cobble'
    | 'forest_snow'
    | 'office_carpet'
    | 'parcel_concrete'
    | 'kitchen_tile'
    | 'parquet_wood'
    | 'feast_wood'
    | 'twixmas_plush'
    | 'szilveszter_plaza';
  roadBase: string;
  roadRim: string;
  roadStamp: 'brass_strip' | 'cobble' | 'dirt_plank' | 'hall_runner' | 'depot_stripe' | 'flour_runner' | 'woven_rug' | 'embroidered_runner' | 'blanket_lane' | 'boulevard_stone';
  buildings: StageBuilding[];
  props: StageProp[];
  arches: StageArch[];
}

export const STAGE_SCENERY: Record<StageTheme, StageScenery> = {
  /* ===== STAGE 1: 100% INDOOR MALL ATRIUM (ZERO OUTDOOR SNOW/FOREST!) ===== */
  mall: {
    isOutdoor: false,
    groundColors: ['#f1ebe1', '#e5dcd0', '#d8cec0'],
    groundPattern: 'mall_terrazzo',
    roadBase: '#7c7872',
    roadRim: '#c9a653',
    roadStamp: 'brass_strip',
    buildings: [
      { x: 255, y: 18, w: 160, h: 62, label: 'TINSEL EMPORIUM', roofColor: '#9b2c3b' },
      { x: 440, y: 18, w: 150, h: 62, label: 'SCENTED CANDLES', roofColor: '#2d6a4f' },
      { x: 615, y: 18, w: 155, h: 62, label: 'GIFT WRAP INC.', roofColor: '#3b5bdb' },
    ],
    props: [
      { kind: 'atrium_tree', x: 86, footY: 166, scale: 0.92 },
      { kind: 'mall_planter', x: 46, footY: 315, scale: 0.95 },
      { kind: 'mall_bench', x: 48, footY: 440, scale: 0.92 },
      { kind: 'mall_planter', x: 850, footY: 165, scale: 0.95 },
      { kind: 'mall_kiosk', x: 880, footY: 268, scale: 0.85 },
      { kind: 'mall_planter', x: 750, footY: 545, scale: 0.95 },
      { kind: 'mall_bench', x: 560, footY: 568, scale: 0.95 },
      { kind: 'gift_pile', x: 225, footY: 572, scale: 0.95 },
      { kind: 'mall_planter', x: 90, footY: 558, scale: 0.9 },
    ],
    arches: [
      { x: 380, y: 315, width: 88, kind: 'sale_banner', label: 'SALE -40%' },
      { x: 702, y: 270, width: 76, kind: 'fairy_garland' },
    ],
  },

  /* ===== STAGE 2: OUTDOOR ADVENT MARKET ===== */
  advent_market: {
    isOutdoor: true,
    groundColors: ['#2a223d', '#47304d', '#cfc2b2'],
    groundPattern: 'advent_cobble',
    roadBase: '#786252',
    roadRim: '#d9d2c7',
    roadStamp: 'cobble',
    buildings: [
      { x: 110, y: 20, w: 155, h: 64, label: 'FORRALT BOR', roofColor: '#9b2c3b' },
      { x: 350, y: 18, w: 170, h: 66, label: 'KÜRTŐSKALÁCS', roofColor: '#8b5e34' },
      { x: 605, y: 20, w: 155, h: 64, label: 'MÉZESKALÁCS', roofColor: '#2d6a4f' },
    ],
    props: [
      { kind: 'pine_tree', x: 46, footY: 162, scale: 0.92 },
      { kind: 'lamp_post', x: 68, footY: 278, scale: 0.95 },
      { kind: 'pine_tree', x: 445, footY: 398, scale: 1.05 },
      { kind: 'lamp_post', x: 848, footY: 215, scale: 0.95 },
      { kind: 'pine_tree', x: 885, footY: 155, scale: 0.92 },
      { kind: 'lamp_post', x: 245, footY: 560, scale: 0.92 },
      { kind: 'market_chalet', x: 52, footY: 560, scale: 0.72 },
      { kind: 'pine_tree', x: 905, footY: 558, scale: 0.95 },
    ],
    arches: [
      { x: 430, y: 110, width: 92, kind: 'fairy_garland' },
      { x: 695, y: 315, width: 82, kind: 'fairy_garland' },
    ],
  },

  /* ===== STAGE 3: OUTDOOR MIKULÁS & KRAMPUS VILLAGE ===== */
  krampus_village: {
    isOutdoor: true,
    groundColors: ['#132035', '#213657', '#d8e4f0'],
    groundPattern: 'forest_snow',
    roadBase: '#635347',
    roadRim: '#e9eff6',
    roadStamp: 'dirt_plank',
    buildings: [
      { x: 295, y: 20, w: 145, h: 64, label: 'MIKULÁS HÁZ', roofColor: '#9b2c3b' },
      { x: 515, y: 18, w: 150, h: 64, label: 'CSIZMAMŰHELY', roofColor: '#4a3f5c' },
    ],
    props: [
      { kind: 'pine_tree', x: 56, footY: 268, scale: 1.05 },
      { kind: 'pine_tree', x: 54, footY: 382, scale: 0.98 },
      { kind: 'pine_tree', x: 76, footY: 525, scale: 1.08 },
      { kind: 'lamp_post', x: 140, footY: 122, scale: 0.9 },
      { kind: 'wood_fence', x: 405, footY: 558, scale: 1.0 },
      { kind: 'pine_tree', x: 878, footY: 145, scale: 1.06 },
      { kind: 'pine_tree', x: 904, footY: 245, scale: 0.96 },
      { kind: 'pine_tree', x: 890, footY: 562, scale: 1.0 },
      { kind: 'village_cottage', x: 56, footY: 112, scale: 0.65 },
    ],
    arches: [
      { x: 295, y: 315, width: 78, kind: 'fairy_garland' },
    ],
  },

  /* ===== STAGE 4: 100% INDOOR OFFICE PARTY ===== */
  office_party: {
    isOutdoor: false,
    groundColors: ['#d7dfe8', '#cad4df', '#bcc7d4'],
    groundPattern: 'office_carpet',
    roadBase: '#5d6b7a',
    roadRim: '#a9b7c6',
    roadStamp: 'hall_runner',
    buildings: [
      { x: 270, y: 18, w: 225, h: 58, label: '“WE ARE A FAMILY” PIZZA', roofColor: '#9b2c3b' },
      { x: 540, y: 18, w: 175, h: 58, label: 'HR KARAOKE STAGE', roofColor: '#5c3d99' },
    ],
    props: [
      { kind: 'office_ficus', x: 56, footY: 162, scale: 0.96 },
      { kind: 'coffee_station', x: 64, footY: 295, scale: 0.9 },
      { kind: 'cubicle', x: 54, footY: 560, scale: 0.95 },
      { kind: 'office_ficus', x: 882, footY: 160, scale: 0.95 },
      { kind: 'pizza_table', x: 522, footY: 562, scale: 0.95 },
      { kind: 'cubicle', x: 878, footY: 556, scale: 0.92, flip: true },
      { kind: 'gift_pile', x: 265, footY: 560, scale: 0.85 },
    ],
    arches: [
      { x: 415, y: 300, width: 82, kind: 'party_pennants', label: 'MANDATORY FUN!' },
    ],
  },

  /* ===== STAGE 5: INDOOR / COVERED PARCEL LOCKER DEPOT ===== */
  parcel_hub: {
    isOutdoor: false,
    groundColors: ['#e3dacb', '#d6ccbc', '#c8beb0'],
    groundPattern: 'parcel_concrete',
    roadBase: '#63564b',
    roadRim: '#e09f3e',
    roadStamp: 'depot_stripe',
    buildings: [
      { x: 110, y: 18, w: 175, h: 60, label: 'PARCEL LOCKERS', roofColor: '#d97706' },
      { x: 345, y: 18, w: 170, h: 60, label: 'TAPE & RIBBONS', roofColor: '#2b6cb0' },
      { x: 575, y: 18, w: 175, h: 60, label: 'EXPRESS DEPOT', roofColor: '#2d6a4f' },
    ],
    props: [
      { kind: 'locker_bank', x: 54, footY: 228, scale: 0.85 },
      { kind: 'box_stack', x: 46, footY: 540, scale: 1.0 },
      { kind: 'wrap_table', x: 882, footY: 210, scale: 0.85 },
      { kind: 'box_stack', x: 445, footY: 562, scale: 0.92 },
      { kind: 'box_stack', x: 902, footY: 556, scale: 0.95 },
      { kind: 'gift_pile', x: 165, footY: 565, scale: 0.9 },
    ],
    arches: [
      { x: 430, y: 285, width: 84, kind: 'tape_banner', label: 'FRAGILE!' },
    ],
  },

  /* ===== STAGE 6: 100% INDOOR WARM BAKERY KITCHEN ===== */
  kitchen_bakery: {
    isOutdoor: false,
    groundColors: ['#f6ebdc', '#ecdec9', '#e2d1b7'],
    groundPattern: 'kitchen_tile',
    roadBase: '#9c714c',
    roadRim: '#f4d9b0',
    roadStamp: 'flour_runner',
    buildings: [
      { x: 120, y: 18, w: 180, h: 60, label: 'MÁKOS & DIÓS', roofColor: '#9b2c3b' },
      { x: 370, y: 18, w: 175, h: 60, label: 'BEJGLI BAR', roofColor: '#bc6c25' },
      { x: 605, y: 18, w: 170, h: 60, label: 'PORCUKOR KFT.', roofColor: '#2d6a4f' },
    ],
    props: [
      { kind: 'flour_sack', x: 56, footY: 295, scale: 0.95 },
      { kind: 'baking_island', x: 58, footY: 525, scale: 0.88 },
      { kind: 'cooling_rack', x: 892, footY: 215, scale: 0.9 },
      { kind: 'flour_sack', x: 575, footY: 566, scale: 0.95 },
      { kind: 'baking_island', x: 904, footY: 554, scale: 0.82 },
    ],
    arches: [
      { x: 445, y: 315, width: 84, kind: 'fairy_garland' },
    ],
  },

  /* ===== STAGE 7: 100% INDOOR LIVING ROOM (NO OUTDOOR FOREST!) ===== */
  living_room_tree: {
    isOutdoor: false,
    groundColors: ['#eadcc8', '#dfccb2', '#d3be9f'],
    groundPattern: 'parquet_wood',
    roadBase: '#8c3b3b',
    roadRim: '#d9a441',
    roadStamp: 'woven_rug',
    buildings: [
      { x: 145, y: 18, w: 170, h: 58, label: 'FÉNYFÜZÉR BOX', roofColor: '#2b6cb0' },
      { x: 390, y: 18, w: 180, h: 58, label: 'DÍSZDOBOZOK', roofColor: '#9b2c3b' },
      { x: 630, y: 18, w: 165, h: 58, label: 'BALCONY VIEW', roofColor: '#3a5a6e', isWindow: true },
    ],
    props: [
      { kind: 'fireplace', x: 74, footY: 168, scale: 0.9 },
      { kind: 'armchair', x: 56, footY: 315, scale: 0.95 },
      { kind: 'ornament_box', x: 64, footY: 564, scale: 0.95 },
      { kind: 'gift_pile', x: 590, footY: 564, scale: 0.95 },
      { kind: 'armchair', x: 896, footY: 185, scale: 0.88, flip: true },
      { kind: 'ornament_box', x: 896, footY: 560, scale: 0.95 },
    ],
    arches: [
      { x: 305, y: 295, width: 82, kind: 'fairy_garland' },
    ],
  },

  /* ===== STAGE 8: 100% INDOOR CHRISTMAS EVE DINING & LIVING ROOM ===== */
  xmas_eve_feast: {
    isOutdoor: false,
    groundColors: ['#ebd9c2', '#dfcab0', '#d1b99b'],
    groundPattern: 'feast_wood',
    roadBase: '#842b3c',
    roadRim: '#e6b43a',
    roadStamp: 'embroidered_runner',
    buildings: [
      { x: 120, y: 18, w: 175, h: 60, label: 'HALÁSZLÉ PULT', roofColor: '#9b2c3b' },
      { x: 365, y: 18, w: 185, h: 60, label: 'SNOWY WINDOW', roofColor: '#2d4b6e', isWindow: true },
      { x: 610, y: 18, w: 175, h: 60, label: 'GYERTYAFÉNY', roofColor: '#6d597a' },
    ],
    props: [
      { kind: 'dinner_table', x: 58, footY: 268, scale: 0.86 },
      { kind: 'indoor_sofa', x: 62, footY: 558, scale: 0.9 },
      { kind: 'atrium_tree', x: 892, footY: 182, scale: 0.86 },
      { kind: 'gift_pile', x: 358, footY: 566, scale: 0.95 },
      { kind: 'indoor_sofa', x: 892, footY: 558, scale: 0.86, flip: true },
    ],
    arches: [
      { x: 475, y: 315, width: 80, kind: 'fairy_garland' },
    ],
  },

  /* ===== STAGE 9: 100% INDOOR TWIXMAS COZY LIMBO ===== */
  twixmas_limbo: {
    isOutdoor: false,
    groundColors: ['#d7d1e6', '#cac2dc', '#bdb3d4'],
    groundPattern: 'twixmas_plush',
    roadBase: '#5d4d7a',
    roadRim: '#d0bfff',
    roadStamp: 'blanket_lane',
    buildings: [
      { x: 130, y: 18, w: 180, h: 58, label: 'DEC 27? DEC 29?', roofColor: '#5f3dc4' },
      { x: 375, y: 18, w: 185, h: 58, label: 'MARADÉK HŰTŐ', roofColor: '#3b5bdb' },
      { x: 625, y: 18, w: 170, h: 58, label: 'PIZSAMA ZÓNA', roofColor: '#7048e8' },
    ],
    props: [
      { kind: 'open_fridge', x: 56, footY: 188, scale: 0.95 },
      { kind: 'floor_cushion', x: 54, footY: 515, scale: 1.0 },
      { kind: 'tupperware_stack', x: 896, footY: 185, scale: 0.95 },
      { kind: 'floor_cushion', x: 445, footY: 566, scale: 0.98 },
      { kind: 'tupperware_stack', x: 896, footY: 558, scale: 0.92 },
    ],
    arches: [
      { x: 465, y: 110, width: 84, kind: 'fairy_garland' },
    ],
  },

  /* ===== STAGE 10: OUTDOOR SZILVESZTER MIDNIGHT SQUARE ===== */
  szilveszter_square: {
    isOutdoor: true,
    groundColors: ['#0b132b', '#1c2541', '#2c3c63'],
    groundPattern: 'szilveszter_plaza',
    roadBase: '#40517a',
    roadRim: '#ffd43b',
    roadStamp: 'boulevard_stone',
    buildings: [
      { x: 115, y: 20, w: 175, h: 60, label: 'BUÉK 2027 TÉR', roofColor: '#9b2c3b' },
      { x: 365, y: 18, w: 195, h: 62, label: 'LENCSE & PEZSGŐ', roofColor: '#b58318' },
      { x: 625, y: 20, w: 175, h: 60, label: 'TŰZIJÁTÉK BÁZIS', roofColor: '#364fc7' },
    ],
    props: [
      { kind: 'lamp_post', x: 56, footY: 255, scale: 0.96 },
      { kind: 'champagne_booth', x: 56, footY: 552, scale: 0.78 },
      { kind: 'pine_tree', x: 890, footY: 162, scale: 0.92 },
      { kind: 'lamp_post', x: 888, footY: 280, scale: 0.92 },
      { kind: 'lamp_post', x: 495, footY: 564, scale: 0.94 },
      { kind: 'gift_pile', x: 894, footY: 558, scale: 0.9 },
    ],
    arches: [
      { x: 235, y: 315, width: 82, kind: 'szilveszter_arch', label: '23:59' },
      { x: 715, y: 315, width: 82, kind: 'szilveszter_arch', label: 'BUÉK!' },
    ],
  },
};
