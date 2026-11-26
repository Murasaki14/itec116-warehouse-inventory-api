import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Supplier } from './entities/supplier.entity';

@Injectable()
export class SuppliersService {
  constructor(
    @InjectRepository(Supplier)
    private readonly supplierRepo: Repository<Supplier>,
  ) {}

  create(data: Partial<Supplier>) {
    const supplier = this.supplierRepo.create(data);
    return this.supplierRepo.save(supplier);
  }

  findAll() {
    return this.supplierRepo.find();
  }

  async findOne(id: number) {
    return this.supplierRepo.findOneBy({ id });
  }

  async update(id: number, data: Partial<Supplier>) {
    await this.supplierRepo.update(id, data);
    return this.supplierRepo.findOneBy({ id });
  }

  async remove(id: number) {
    const existing = await this.supplierRepo.findOneBy({ id });
    if (!existing) {
      return { deleted: false, id };
    }
    await this.supplierRepo.delete(id);
    return { deleted: true, id };
  }
}