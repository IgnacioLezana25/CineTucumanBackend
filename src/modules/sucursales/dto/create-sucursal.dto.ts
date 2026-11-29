import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { EnlaceSucursalDto } from './enlace-sucursal.dto.js';

export class CreateSucursalDto {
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

  @IsInt({
    message: 'El identificador de la ciudad tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la ciudad tiene que ser mayor que cero.',
  })
  ciudadId: number;

  @IsString({ message: 'La dirección tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar la dirección.' })
  @MaxLength(100, {
    message: 'La dirección puede tener hasta $constraint1 caracteres.',
  })
  direccion: string;

  @IsOptional()
  @IsString({ message: 'La descripción tiene que ser un texto.' })
  descripcion?: string;

  @IsOptional()
  @IsString({ message: 'La referencia tiene que ser un texto.' })
  @MaxLength(120, {
    message: 'La referencia puede tener hasta $constraint1 caracteres.',
  })
  referencia?: string;

  @IsOptional()
  @IsString({ message: 'El archivo de la imagen tiene que ser un texto.' })
  @MaxLength(120, {
    message:
      'El archivo de la imagen puede tener hasta $constraint1 caracteres.',
  })
  imagenArchivo?: string;

  @IsOptional()
  @IsBoolean({ message: 'El campo destacada tiene que ser verdadero o falso.' })
  destacada?: boolean;

  @IsOptional()
  @IsArray({ message: 'Enviá los enlaces como una lista.' })
  @ArrayMaxSize(3, {
    message:
      'No se pueden enviar más de $constraint1 elementos en los enlaces.',
  })
  @ArrayUnique((enlace: EnlaceSucursalDto) => enlace.tipo, {
    message: 'No se pueden repetir elementos en los enlaces.',
  })
  @ValidateNested({ each: true })
  @Type(() => EnlaceSucursalDto)
  enlaces?: EnlaceSucursalDto[];
}
