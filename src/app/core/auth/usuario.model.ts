export interface UsuarioDto {
  id: number;
  username: string;
  documentoIdentidad: string;
  nombres: string;
  apellidoPaterno: string;
  apellidoMaterno: string;
  email: string;
  telefono: string;
  roles: string[];
  ipress: string[];
  regiones: string[];
  convenios: ConvenioDto[];
  proveedor: ProveedorDto[];
}

export interface ConvenioDto {
  // definir cuando tengas estructura
}

export interface ProveedorDto {
  // definir cuando tengas estructura
}
