import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class ActorPeliculaDto {
  @IsString({ message: 'El nombre del actor tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el nombre del actor.' })
  @MaxLength(80, {
    message: 'El nombre del actor puede tener hasta $constraint1 caracteres.',
  })
  nombre: string;

  @IsOptional()
  @IsString({ message: 'El archivo de la foto tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el archivo de la foto.' })
  @MaxLength(120, {
    message: 'El archivo de la foto puede tener hasta $constraint1 caracteres.',
  })
  fotoArchivo?: string;
}
