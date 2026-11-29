import { Type } from 'class-transformer';
import {
  ArrayMaxSize,
  ArrayUnique,
  IsArray,
  IsBoolean,
  IsIn,
  IsInt,
  IsISO8601,
  IsNotEmpty,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  Max,
  MaxLength,
  ValidateNested,
} from 'class-validator';
import { ActorPeliculaDto } from './actor-pelicula.dto.js';

export class CreatePeliculaDto {
  @IsString({ message: 'El identificador (slug) tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el identificador (slug).' })
  @MaxLength(80, {
    message:
      'El identificador (slug) puede tener hasta $constraint1 caracteres.',
  })
  slug: string;

  @IsString({ message: 'El título tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el título.' })
  @MaxLength(150, {
    message: 'El título puede tener hasta $constraint1 caracteres.',
  })
  titulo: string;

  @IsOptional()
  @IsString({ message: 'El título original tiene que ser un texto.' })
  @MaxLength(150, {
    message: 'El título original puede tener hasta $constraint1 caracteres.',
  })
  tituloOriginal?: string;

  @IsOptional()
  @IsString({ message: 'La sinopsis tiene que ser un texto.' })
  sinopsis?: string;

  @IsOptional()
  @IsInt({ message: 'La duración tiene que ser un número entero.' })
  @IsPositive({ message: 'La duración tiene que ser mayor que cero.' })
  @Max(32767, { message: 'La duración puede ser como máximo $constraint1.' })
  duracionMinutos?: number;

  @IsOptional()
  @IsInt({
    message:
      'El identificador de la clasificación tiene que ser un número entero.',
  })
  @IsPositive({
    message:
      'El identificador de la clasificación tiene que ser mayor que cero.',
  })
  clasificacionId?: number;

  @IsIn(['en-cartelera', 'proximamente'], {
    message: 'El estado tiene que ser uno de estos valores: $constraint1.',
  })
  estado: string;

  @IsOptional()
  @IsBoolean({ message: 'El campo destacada tiene que ser verdadero o falso.' })
  destacada?: boolean;

  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha de estreno no tiene un formato de fecha válido.' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'fechaEstreno debe tener el formato AAAA-MM-DD',
  })
  fechaEstreno?: string;

  @IsString({ message: 'El archivo del póster tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el archivo del póster.' })
  @MaxLength(120, {
    message: 'El archivo del póster puede tener hasta $constraint1 caracteres.',
  })
  posterArchivo: string;

  @IsOptional()
  @IsString({ message: 'El tráiler de YouTube tiene que ser un texto.' })
  @MaxLength(20, {
    message: 'El tráiler de YouTube puede tener hasta $constraint1 caracteres.',
  })
  trailerYoutube?: string;

  @IsOptional()
  @IsString({ message: 'El director tiene que ser un texto.' })
  @MaxLength(100, {
    message: 'El director puede tener hasta $constraint1 caracteres.',
  })
  director?: string;

  @IsOptional()
  @IsString({ message: 'El país de origen tiene que ser un texto.' })
  @MaxLength(60, {
    message: 'El país de origen puede tener hasta $constraint1 caracteres.',
  })
  paisOrigen?: string;

  @IsOptional()
  @IsArray({ message: 'Enviá los géneros como una lista.' })
  @ArrayUnique(undefined, {
    message: 'No se pueden repetir elementos en los géneros.',
  })
  @IsInt({
    each: true,
    message: 'Cada elemento de los géneros tiene que ser un número entero.',
  })
  @IsPositive({
    each: true,
    message: 'Cada elemento de los géneros tiene que ser mayor que cero.',
  })
  generoIds?: number[];

  @IsOptional()
  @IsArray({ message: 'Enviá el reparto como una lista.' })
  @ArrayMaxSize(30, {
    message: 'No se pueden enviar más de $constraint1 elementos en el reparto.',
  })
  @ArrayUnique((actor: ActorPeliculaDto) => actor.nombre, {
    message: 'No se pueden repetir elementos en el reparto.',
  })
  @ValidateNested({ each: true })
  @Type(() => ActorPeliculaDto)
  reparto?: ActorPeliculaDto[];
}
