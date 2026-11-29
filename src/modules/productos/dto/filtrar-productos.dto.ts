import { IsIn, IsOptional } from 'class-validator';

export class FiltrarProductosDto {
  @IsOptional()
  @IsIn(['combo', 'snack', 'bebida'], {
    message:
      'El filtro categoría tiene que ser uno de estos valores: $constraint1.',
  })
  categoria?: string;

  @IsOptional()
  @IsIn(['true', 'false'], {
    message:
      'El filtro activo tiene que ser uno de estos valores: $constraint1.',
  })
  activo?: string;
}
