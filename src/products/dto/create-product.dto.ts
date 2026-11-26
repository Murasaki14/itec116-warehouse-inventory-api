export class CreateProductDto {
  sku?: string;
  name: string;
  description?: string;
  price?: number;
  quantity?: number;
  reorderLevel?: number;
  categoryId?: number | null;
}