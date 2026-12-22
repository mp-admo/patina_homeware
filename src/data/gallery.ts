/**
 * Sample pieces for the gallery prototype . None of them are real listings:
 * no makers, dates or provenance are claimed until a piece has them confirmed.
 */
export interface Piece {
  id: string;
  name: string;
  category: 'Seating' | 'Tables' | 'Storage' | 'Lighting' | 'Decor';
  material: string;
  dimensions: string;
  condition: 'As found' | 'Restored' | 'Condition pending';
  sold: boolean;
  /** Sample price in USD. */
  price?: number;
  story: string;
  /** Path inside /public. Without it a grey placeholder is shown. */
  image?: string;
  /** Intrinsic size of the cover photo, used to reserve the mobile gallery height. */
  imageWidth?: number;
  imageHeight?: number;
  additionalImages?: string[];
}

const piece = (
  id: string,
  name: string,
  category: Piece['category'],
  material: string,
  dimensions: string,
  condition: Piece['condition'],
  story: string,
  sold = false,
): Piece => ({ id, name, category, material, dimensions, condition, story, sold });

const listed: Piece[] = [
  piece('walnut-credenza', 'Alderline Credenza', 'Storage', 'Walnut', '60 W × 18 D × 30 H in', 'Restored', 'A long, low walnut credenza with a warm grain and generous closed storage.'),
  piece('accent-armchair', 'Tufted Armchair', 'Seating', 'Upholstery, wood', '34 W × 35 D × 42 H in', 'As found', 'A tall, button-tufted seat with generous rolled arms.'),
  piece('dining-set', 'Dining Set', 'Tables', 'Wood, woven rattan', '72 W × 36 D × 30 H in', 'As found', 'A long wooden table with woven chairs, made for unhurried dinners.'),
  piece('wooden-table-lamp', 'Wooden Table Lamp', 'Lighting', 'Wood, linen', '18 H in', 'As found', 'A turned wooden base and a simple shade with a warm glow.', true),
  piece('spindle-chair', 'Hawthorn Chair', 'Seating', 'Wood', '17 W × 19 D × 35 H in', 'Restored', 'A restored spindle-back chair with a simple, sturdy frame for a desk or table.'),
  piece('plywood-chair', 'Plywood Chair', 'Seating', 'Plywood, wood', '19 W × 20 D × 31 H in', 'As found', 'A curved seat and back on light, tapered legs.'),
  piece('leather-sofa', 'Leather Sofa', 'Seating', 'Leather, hardwood', '82 W × 34 D × 32 H in', 'Restored', 'Clean lines, a tufted seat and a warm, lived-in tone.', true),
  piece('bar-stool', 'Wooden Bar Stool', 'Seating', 'Wood', '13 W × 13 D × 30 H in', 'As found', 'A slim stool with a round seat and a footrest.'),
  piece('nesting-tables', 'Nesting Tables', 'Tables', 'Wood', '22 W × 14 D × 22 H in', 'Restored', 'Three tables that slide into one another.'),
  piece('ceramic-table-lamp', 'Ceramic Table Lamp', 'Lighting', 'Glazed ceramic', '26 H in', 'As found', 'A textured base with a calm, diffused light.'),
  piece('low-cabinet', 'Morrow Cabinet', 'Storage', 'Wood', '48 W × 16 D × 24 H in', 'As found', 'A compact wooden cabinet with open shelves and a sliding front, at home under a window.'),
  piece('brass-vases', 'Pair of Brass Vases', 'Decor', 'Hammered brass', '10 H and 14 H in', 'As found', 'Two hammered forms that catch the light on a console or shelf.', true),
];

/** Pieces that already have a photo in /public/products. */
const photographed = new Set([
  'walnut-credenza',
  'dining-set',
  'wooden-table-lamp',
  'brass-vases',
  'accent-armchair',
  'bar-stool',
  'ceramic-table-lamp',
  'leather-sofa',
  'low-cabinet',
  'nesting-tables',
  'plywood-chair',
  'spindle-chair',
]);

const samplePrices: Record<string, number> = {
  'walnut-credenza': 1450,
  'accent-armchair': 520,
  'dining-set': 1850,
  'wooden-table-lamp': 180,
  'spindle-chair': 340,
  'plywood-chair': 160,
  'leather-sofa': 1950,
  'bar-stool': 95,
  'nesting-tables': 340,
  'ceramic-table-lamp': 190,
  'low-cabinet': 680,
  'brass-vases': 210,
};

export const examplePieces: Piece[] = listed.map((item) => ({
  ...item,
  price: samplePrices[item.id],
  ...(photographed.has(item.id)
    ? { image: `/products/${item.id}.jpg`, imageWidth: 1000, imageHeight: 1250 }
    : {}),
}));

interface CollectionPiece extends Piece {
  image: string;
  imageWidth: number;
  imageHeight: number;
  price: number;
}

const collectionListings: (Omit<CollectionPiece, 'sold' | 'condition' | 'imageWidth' | 'imageHeight'> & {
  condition?: Piece['condition'];
  imageWidth?: number;
})[] = [
  {
    id: 'low-cabinet',
    name: 'Morrow Cabinet',
    category: 'Storage',
    material: 'Wood, metal hardware',
    condition: 'As found',
    price: 680,
    dimensions: '46 W × 21 D × 34 H in',
    story: 'A three-drawer chest with curved sides, ornate pulls, and a scalloped apron.',
    image: '/chest_card.webp',
    additionalImages: ['/chest_card_02.webp', '/chest_card_03.webp', '/chest_card_04.webp'],
  },
  {
    id: 'walnut-credenza',
    name: 'Alderline Credenza',
    category: 'Storage',
    material: 'Wood, metal hardware',
    condition: 'Restored',
    price: 1450,
    dimensions: '76 W × 21 D × 33 H in',
    story: 'A long sideboard with four paneled doors, rounded corners, and a warm wood finish.',
    image: '/credenza_card.webp',
  },
  {
    id: 'spindle-chair',
    name: 'Hawthorn Chair',
    category: 'Seating',
    material: 'Wood, upholstery',
    condition: 'Restored',
    price: 340,
    dimensions: '26 W × 26 D × 41 H in',
    story: 'Olive-green button tufting, a carved wooden crest, and curved arms give this chair a distinctive profile.',
    image: '/chair_card.webp',
    imageWidth: 800,
  },
  {
    id: 'ember-armchair',
    name: 'Ember Armchair',
    category: 'Seating',
    material: 'Wood, fabric upholstery',
    price: 780,
    dimensions: '34 W × 33 D × 30 H in',
    story: 'Cognac-colored upholstery wraps around a deep seat, framed by sculpted wooden arms.',
    image: '/armchair_card.webp',
  },
  {
    id: 'gabled-armoire',
    name: 'Gabled Armoire',
    category: 'Storage',
    material: 'Wood, metal hardware',
    price: 1650,
    dimensions: '62 W × 24 D × 80 H in',
    story: 'A three-door wardrobe with an arched crown, shaped panels, and slender metal pulls.',
    image: '/armoire_card.webp',
  },
  {
    id: 'dusk-nightstand',
    name: 'Dusk Nightstand',
    category: 'Tables',
    material: 'Wood, metal hardware',
    price: 290,
    dimensions: '22 W × 17 D × 24 H in',
    story: 'A compact bedside table with two framed drawers, round knobs, and tapered legs.',
    image: '/bedside_table_card.webp',
  },
  {
    id: 'oatline-chair',
    name: 'Oatline Chair',
    category: 'Seating',
    material: 'Wood, fabric upholstery',
    price: 320,
    dimensions: '20 W × 22 D × 32 H in',
    story: 'A rounded backrest and woven oat-colored upholstery soften the lines of this tapered wooden chair.',
    image: '/chair2_card.webp',
  },
  {
    id: 'drift-sofa',
    name: 'Drift Sofa',
    category: 'Seating',
    material: 'Wood, fabric upholstery',
    price: 1950,
    dimensions: '88 W × 36 D × 31 H in',
    story: 'A low two-cushion sofa with a continuous curved back, cream upholstery, and an exposed wood base.',
    image: '/sofa_card.webp',
  },
  {
    id: 'marigold-lamp',
    name: 'Marigold Lamp',
    category: 'Lighting',
    material: 'Metal base, fabric shade',
    price: 260,
    dimensions: '15 in shade diameter × 26 H in',
    story: 'A shaped floral shade with a scalloped fringe tops this lamp’s ornate, bronze-toned base.',
    image: '/table_lamp.webp',
  },
];

export const collectionPieces: CollectionPiece[] = collectionListings.map((item) => ({
  condition: 'Condition pending',
  imageWidth: 801,
  ...item,
  dimensions: `Approx. ${item.dimensions}`,
  sold: false,
  imageHeight: 660,
}));

const collectionIds = new Set(collectionPieces.map((item) => item.id));
export const pieces: Piece[] = [
  ...collectionPieces,
  ...examplePieces.filter((item) => !collectionIds.has(item.id)),
];
