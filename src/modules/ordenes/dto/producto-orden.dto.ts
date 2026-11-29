import { IsInt, IsPositive, Max, Min } from 'class-validator';

export class ProductoOrdenDto {
  @IsInt({
    message: 'El identificador del producto tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador del producto tiene que ser mayor que cero.',
  })
  productoId: number;

  @IsInt({ message: 'La cantidad tiene que ser un número entero.' })
  @Min(1, { message: 'La cantidad tiene que ser como mínimo $constraint1.' })
  @Max(10, { message: 'La cantidad puede ser como máximo $constraint1.' })
  cantidad: number;
}
