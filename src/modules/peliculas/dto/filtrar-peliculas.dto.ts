import { IsIn, IsOptional, IsString, MaxLength } from 'class-validator';

export class FiltrarPeliculasDto {
  @IsOptional()
  @IsIn(['en-cartelera', 'proximamente'], {
    message:
      'El filtro estado tiene que ser uno de estos valores: $constraint1.',
  })
  estado?: string;

  @IsOptional()
  @IsIn(['true', 'false'], {
    message:
      'El filtro destacada tiene que ser uno de estos valores: $constraint1.',
  })
  destacada?: string;

  @IsOptional()
  @IsString({ message: 'La búsqueda tiene que ser un texto.' })
  @MaxLength(150, {
    message: 'La búsqueda puede tener hasta $constraint1 caracteres.',
  })
  q?: string;
}
