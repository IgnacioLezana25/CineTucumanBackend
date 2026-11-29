import { Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsPositive } from 'class-validator';

export class FiltrarOrdenesDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({
    message: 'El identificador del usuario tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador del usuario tiene que ser mayor que cero.',
  })
  usuarioId?: number;

  @IsOptional()
  @IsIn(['pendiente', 'pagada', 'cancelada'], {
    message:
      'El filtro estado tiene que ser uno de estos valores: $constraint1.',
  })
  estado?: string;
}
