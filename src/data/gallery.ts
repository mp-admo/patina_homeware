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
  condition: 'As found' | 'Restored';
  sold: boolean;
  /** Sample price in USD. Shown on the piece page only, never in the gallery. */
  price?: number;
  story: string;
  /** Path inside /public. Without it a grey placeholder is shown. */
  image?: string;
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
  piece('walnut-credenza', 'Walnut Credenza', 'Storage', 'Walnut', '60 W × 18 D × 30 H in', 'Restored', 'A long, low silhouette with a warm grain and generous closed storage.'),
  piece('accent-armchair', 'Tufted Armchair', 'Seating', 'Upholstery, wood', '34 W × 35 D × 42 H in', 'As found', 'A tall, button-tufted seat with generous rolled arms.'),
  piece('dining-set', 'Dining Set', 'Tables', 'Wood, woven rattan', '72 W × 36 D × 30 H in', 'As found', 'A long wooden table with woven chairs, made for unhurried dinners.'),
  piece('wooden-table-lamp', 'Wooden Table Lamp', 'Lighting', 'Wood, linen', '18 H in', 'As found', 'A turned wooden base and a simple shade with a warm glow.', true),
  piece('spindle-chair', 'Spindle-Back Chair', 'Seating', 'Wood', '17 W × 19 D × 35 H in', 'Restored', 'A simple, sturdy frame that works at a desk or a table.'),
  piece('plywood-chair', 'Plywood Chair', 'Seating', 'Plywood, wood', '19 W × 20 D × 31 H in', 'As found', 'A curved seat and back on light, tapered legs.'),
  piece('leather-sofa', 'Leather Sofa', 'Seating', 'Leather, hardwood', '82 W × 34 D × 32 H in', 'Restored', 'Clean lines, a tufted seat and a warm, lived-in tone.', true),
  piece('bar-stool', 'Wooden Bar Stool', 'Seating', 'Wood', '13 W × 13 D × 30 H in', 'As found', 'A slim stool with a round seat and a footrest.'),
  piece('nesting-tables', 'Nesting Tables', 'Tables', 'Wood', '22 W × 14 D × 22 H in', 'Restored', 'Three tables that slide into one another.'),
  piece('ceramic-table-lamp', 'Ceramic Table Lamp', 'Lighting', 'Glazed ceramic', '26 H in', 'As found', 'A textured base with a calm, diffused light.'),
  piece('low-cabinet', 'Low Cabinet', 'Storage', 'Wood', '48 W × 16 D × 24 H in', 'As found', 'Open shelves and a sliding front, at home under a window.'),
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
  'spindle-chair': 140,
  'plywood-chair': 160,
  'leather-sofa': 1950,
  'bar-stool': 95,
  'nesting-tables': 340,
  'ceramic-table-lamp': 190,
  'low-cabinet': 420,
  'brass-vases': 210,
};

export const pieces: Piece[] = listed.map((item) => ({
  ...item,
  price: samplePrices[item.id],
  image: photographed.has(item.id) ? `/products/${item.id}.jpg` : undefined,
}));
