import {
  IsIn,
  IsInt,
  IsISO8601,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsPositive,
  IsString,
  Matches,
  Max,
  MaxLength,
} from 'class-validator';

export class CreateFuncionDto {
  @IsInt({
    message: 'El identificador de la película tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la película tiene que ser mayor que cero.',
  })
  peliculaId: number;

  @IsInt({
    message: 'El identificador de la sala tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la sala tiene que ser mayor que cero.',
  })
  salaId: number;

  @IsISO8601(
    { strict: true },
    {
      message: 'La fecha y hora de inicio no tiene un formato de fecha válido.',
    },
  )
  @Matches(
    /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2}(\.\d+)?)?(Z|[+-]\d{2}:\d{2})$/,
    {
      message:
        'iniciaEn debe incluir fecha, hora y zona horaria, por ejemplo 2026-11-13T19:20:00-03:00',
    },
  )
  iniciaEn: string;

  @IsIn(['2D', '3D'], {
    message: 'El formato tiene que ser uno de estos valores: $constraint1.',
  })
  formato: string;

  @IsOptional()
  @IsString({ message: 'El idioma tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el idioma.' })
  @MaxLength(30, {
    message: 'El idioma puede tener hasta $constraint1 caracteres.',
  })
  idioma?: string;

  @IsNumber(
    { maxDecimalPlaces: 2 },
    { message: 'El precio tiene que ser un número con hasta 2 decimales.' },
  )
  @IsPositive({ message: 'El precio tiene que ser mayor que cero.' })
  @Max(99999999.99, {
    message: 'El precio puede ser como máximo $constraint1.',
  })
  precio: number;
}
