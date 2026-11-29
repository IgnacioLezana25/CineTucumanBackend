import { IsEmail, IsNotEmpty, IsString, MaxLength } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Ingresá un correo electrónico válido.' })
  @MaxLength(120, {
    message: 'El correo puede tener hasta $constraint1 caracteres.',
  })
  correo: string;

  @IsString({ message: 'La contraseña tiene que ser un texto.' })
  @IsNotEmpty({ message: 'Falta completar la contraseña.' })
  @MaxLength(72, {
    message: 'La contraseña puede tener hasta $constraint1 caracteres.',
  })
  contrasena: string;
}
