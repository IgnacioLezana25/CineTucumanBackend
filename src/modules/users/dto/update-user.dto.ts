import {
  IsIn,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class UpdateUserDto {
  @IsOptional()
  @IsString({ message: 'El nombre tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el nombre.' })
  @MaxLength(60, {
    message: 'El nombre puede tener hasta $constraint1 caracteres.',
  })
  nombre?: string;

  @IsOptional()
  @IsString({ message: 'El apellido tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el apellido.' })
  @MaxLength(60, {
    message: 'El apellido puede tener hasta $constraint1 caracteres.',
  })
  apellido?: string;

  @IsOptional()
  @IsString({ message: 'La contraseña tiene que ser un texto.' })
  @MinLength(8, {
    message: 'La contraseña tiene que tener al menos $constraint1 caracteres.',
  })
  @MaxLength(72, {
    message: 'La contraseña puede tener hasta $constraint1 caracteres.',
  })
  contrasena?: string;

  @IsOptional()
  @IsString({ message: 'La contraseña actual tiene que ser un texto.' })
  @MaxLength(72, {
    message: 'La contraseña actual puede tener hasta $constraint1 caracteres.',
  })
  contrasenaActual?: string;

  @IsOptional()
  @IsIn(['cliente', 'admin'], {
    message: 'El rol tiene que ser uno de estos valores: $constraint1.',
  })
  rol?: string;
}
