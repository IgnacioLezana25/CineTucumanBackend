import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayNotEmpty,
  ArrayUnique,
  IsArray,
  IsOptional,
  ValidateNested,
} from 'class-validator';
import { EntradaOrdenDto } from './entrada-orden.dto.js';
import { ProductoOrdenDto } from './producto-orden.dto.js';

export class CreateOrdenDto {
  @IsOptional()
  @IsArray({ message: 'Enviá las entradas como una lista.' })
  @ArrayNotEmpty({
    message: 'Si enviás las entradas, tiene que haber al menos un elemento.',
  })
  @ArrayMaxSize(6, {
    message:
      'No se pueden enviar más de $constraint1 elementos en las entradas.',
  })
  @ArrayUnique(
    (entrada: EntradaOrdenDto) => `${entrada.funcionId}-${entrada.butacaId}`,
    { message: 'No se pueden repetir elementos en las entradas.' },
  )
  @ValidateNested({ each: true })
  @Type(() => EntradaOrdenDto)
  entradas?: EntradaOrdenDto[];

  @IsOptional()
  @IsArray({ message: 'Enviá los productos como una lista.' })
  @ArrayNotEmpty({
    message: 'Si enviás los productos, tiene que haber al menos un elemento.',
  })
  @ArrayMaxSize(20, {
    message:
      'No se pueden enviar más de $constraint1 elementos en los productos.',
  })
  @ArrayUnique((producto: ProductoOrdenDto) => producto.productoId, {
    message: 'No se pueden repetir elementos en los productos.',
  })
  @ValidateNested({ each: true })
  @Type(() => ProductoOrdenDto)
  productos?: ProductoOrdenDto[];
}
