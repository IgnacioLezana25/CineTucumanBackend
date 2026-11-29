import {
  IsBoolean,
  IsIn,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Max,
  MaxLength,
} from 'class-validator';

export class CreateProductoDto {
  @IsString({ message: 'El identificador (slug) tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el identificador (slug).' })
  @MaxLength(60, {
    message:
      'El identificador (slug) puede tener hasta $constraint1 caracteres.',
  })
  slug: string;

  @IsString({ message: 'El nombre tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el nombre.' })
  @MaxLength(80, {
    message: 'El nombre puede tener hasta $constraint1 caracteres.',
  })
  nombre: string;

  @IsOptional()
  @IsString({ message: 'La descripción tiene que ser un texto.' })
  @MaxLength(200, {
    message: 'La descripción puede tener hasta $constraint1 caracteres.',
  })
  descripcion?: string;

  @IsIn(['combo', 'snack', 'bebida'], {
    message: 'La categoría tiene que ser uno de estos valores: $constraint1.',
  })
  categoria: string;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El precio tiene que ser un número con hasta 2 decimales.' },
  )
  @IsPositive({ message: 'El precio tiene que ser mayor que cero.' })
  @Max(99999999.99, {
    message: 'El precio puede ser como máximo $constraint1.',
  })
  precio: number;

  @IsOptional()
  @IsBoolean({ message: 'El campo activo tiene que ser verdadero o falso.' })
  activo?: boolean;
}
