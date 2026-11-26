export class UpdateProductDto {
  sku?: string;
  name?: string;
  description?: string;
  price?: number;
  quantity?: number;
  reorderLevel?: number;
  categoryId?: number | null;
}