import { StockMovementType } from '../entities/stock-movement.entity';

export class CreateStockMovementDto {
  productId: number;
  type: StockMovementType;
  quantity: number;
  remarks?: string;
}