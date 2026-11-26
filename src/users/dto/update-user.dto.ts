import { IsIn, IsOptional, IsString } from 'class-validator';
import type { UserRole } from '../entities/user.entity';

export class UpdateUserDto {
  @IsOptional()
  @IsString()
  name?: string;

  @IsOptional()
  @IsString()
  email?: string;

  @IsOptional()
  @IsIn(['ADMIN', 'STAFF'])
  role?: UserRole;
}