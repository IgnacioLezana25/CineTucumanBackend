import { IsIn, IsOptional } from 'class-validator';

export class FiltrarSucursalesDto {
  @IsOptional()
  @IsIn(['true', 'false'], {
    message:
      'El filtro destacada tiene que ser uno de estos valores: $constraint1.',
  })
  destacada?: string;
}
