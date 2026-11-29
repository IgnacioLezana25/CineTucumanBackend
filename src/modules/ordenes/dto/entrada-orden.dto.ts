import { IsInt, IsPositive } from 'class-validator';

export class EntradaOrdenDto {
  @IsInt({
    message: 'El identificador de la función tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la función tiene que ser mayor que cero.',
  })
  funcionId: number;

  @IsInt({
    message: 'El identificador de la butaca tiene que ser un número entero.',
  })
  @IsPositive({
    message: 'El identificador de la butaca tiene que ser mayor que cero.',
  })
  butacaId: number;
}
