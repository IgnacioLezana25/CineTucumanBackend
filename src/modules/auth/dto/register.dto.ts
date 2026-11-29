import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegisterDto {
  @IsString({ message: 'El nombre tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el nombre.' })
  @MaxLength(60, {
    message: 'El nombre puede tener hasta $constraint1 caracteres.',
  })
  nombre: string;

  @IsString({ message: 'El apellido tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar el apellido.' })
  @MaxLength(60, {
    message: 'El apellido puede tener hasta $constraint1 caracteres.',
  })
  apellido: string;

  @IsEmail({}, { message: 'Ingresá un correo electrónico válido.' })
  @MaxLength(120, {
    message: 'El correo puede tener hasta $constraint1 caracteres.',
  })
  correo: string;

  @IsString({ message: 'La contraseña tiene que ser un texto.' })
  @MinLength(8, {
    message: 'La contraseña tiene que tener al menos $constraint1 caracteres.',
  })
  @MaxLength(72, {
    message: 'La contraseña puede tener hasta $constraint1 caracteres.',
  })
  contrasena: string;
}
