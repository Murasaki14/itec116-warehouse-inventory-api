import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DataSource, Repository } from 'typeorm';
import { StockMovement } from './entities/stock-movement.entity';
import { CreateStockMovementDto } from './dto/create-stock-movement.dto';
import { Product } from '../products/entities/product.entity';

@Injectable()
export class StockMovementsService {
  constructor(
    @InjectRepository(StockMovement)
    private readonly movementRepository: Repository<StockMovement>,
    private readonly dataSource: DataSource,
  ) {}

  async create(dto: CreateStockMovementDto): Promise<StockMovement> {
    const qty = Number(dto.quantity);
    if (!Number.isInteger(qty) || qty <= 0) {
      throw new BadRequestException('Quantity must be a positive integer');
    }

    if (dto.type !== 'IN' && dto.type !== 'OUT') {
      throw new BadRequestException('Type must be IN or OUT');
    }

    return this.dataSource.transaction(async (manager) => {
      const product = await manager.findOne(Product, {
        where: { id: Number(dto.productId) },
      });

      if (!product) {
        throw new NotFoundException(`Product #${dto.productId} not found`);
      }

      const currentStock = Number(product.quantity ?? 0);

      if (dto.type === 'OUT' && currentStock < qty) {
        throw new BadRequestException(
          `Insufficient stock. Available: ${currentStock}, Requested: ${qty}`,
        );
      }

      product.quantity =
        dto.type === 'IN' ? currentStock + qty : currentStock - qty;

      await manager.save(Product, product);

      const movement = manager.create(StockMovement, {
        product,
        type: dto.type,
        quantity: qty,
        remarks: dto.remarks?.trim() || null,
      });

      return manager.save(StockMovement, movement);
    });
  }

  async findAll(): Promise<StockMovement[]> {
    return this.movementRepository.find({
      relations: { product: true },
      order: { id: 'DESC' },
    });
  }
}