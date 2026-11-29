import { IsIn, IsNotEmpty, IsString, IsUrl, MaxLength } from 'class-validator';

export class EnlaceSucursalDto {
  @IsIn(['sitio', 'instagram', 'facebook'], {
    message:
      'El tipo de enlace tiene que ser uno de estos valores: $constraint1.',
  })
  tipo: string;

  @IsString({ message: 'La dirección del enlace tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar la dirección del enlace.' })
  @MaxLength(200, {
    message:
      'La dirección del enlace puede tener hasta $constraint1 caracteres.',
  })
  @IsUrl(
    { require_protocol: true, protocols: ['http', 'https'] },
    {
      message:
        'La dirección del enlace tiene que ser una dirección web válida, con http:// o https://.',
    },
  )
  url: string;
}
