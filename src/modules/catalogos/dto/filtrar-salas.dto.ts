import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsPositive } from 'class-validator';

export class FiltrarSalasDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({
    message: 'El identificador de la sucursal tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la sucursal tiene que ser mayor que cero.',
  })
  sucursalId?: number;
}
