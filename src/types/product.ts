export type ProductStatus = 'available' | 'reserved' | 'sold';
export type ProductCondition = 'As found' | 'Restored';

export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  material: string;
  dimensions: string;
  condition: ProductCondition;
  /** A few sentences shown in the product window. */
  description: string;
  status: ProductStatus;
  /** Path inside /public, e.g. "/products/walnut-credenza.jpg". Empty shows a placeholder. */
  image: string;
}
