import { Type } from 'class-transformer';
import {
  IsIn,
  IsInt,
  IsISO8601,
  IsOptional,
  IsPositive,
  Matches,
} from 'class-validator';

export class FiltrarFuncionesDto {
  @IsOptional()
  @Type(() => Number)
  @IsInt({
    message: 'El identificador de la película tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la película tiene que ser mayor que cero.',
  })
  peliculaId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({
    message: 'El identificador de la sucursal tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la sucursal tiene que ser mayor que cero.',
  })
  sucursalId?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt({
    message: 'El identificador de la sala tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la sala tiene que ser mayor que cero.',
  })
  salaId?: number;

  @IsOptional()
  @IsISO8601(
    { strict: true },
    { message: 'La fecha no tiene un formato de fecha válido.' },
  )
  @Matches(/^\d{4}-\d{2}-\d{2}$/, {
    message: 'fecha debe tener el formato AAAA-MM-DD',
  })
  fecha?: string;

  @IsOptional()
  @IsIn(['2D', '3D'], {
    message:
      'El filtro formato tiene que ser uno de estos valores: $constraint1.',
  })
  formato?: string;

  @IsOptional()
  @IsIn(['true', 'false'], {
    message:
      'El filtro proximas tiene que ser uno de estos valores: $constraint1.',
  })
  proximas?: string;
}
