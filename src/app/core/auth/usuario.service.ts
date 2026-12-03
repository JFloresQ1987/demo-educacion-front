// import { inject, Injectable } from '@angular/core';
// import { map, Observable } from 'rxjs';
// // import { ApiResponse } from '../dtos/api-response.model';
// import { HttpClient } from '@angular/common/http';
// import { ApiResponse } from '../dtos/api-response.model';
// import { BaseApiService } from '../services/base-api.service';
// import { API_CONFIG } from '../tokens/api-url.token';
// import { UsuarioDto } from './usuario.model';
// // import { UsuarioDto } from '../models/responses/usuario.model';
// // import { API_CONFIG } from '../../../core/tokens/api-url.token';
// // import { ApiResponse } from '../../../core/dtos/api-response.model';
// // import { BaseApiService } from '../../../core/services/base-api.service';
// // import { UsuarioDto } from '../model/usuario.model';

// @Injectable({ providedIn: 'root' })
// export class UsuarioService extends BaseApiService {
//   private readonly resource = 'users';

//   constructor() {
//     const http = inject(HttpClient);
//     const config = inject(API_CONFIG);

//     super(http, config.dev);
//   }

//   getUsuario(documentoIdentidad: string): Observable<ApiResponse<UsuarioDto>> {
//     return this.get<ApiResponse<UsuarioDto>>(
//       `${this.resource}/usuarios/detalle/${documentoIdentidad}/SGPS`,
//     );
//   }
//   // private readonly http = inject(HttpClient);
//   // private readonly baseUrl = `https://dev-ios-be.saludpol.gob.pe:31289/api/v1/users`;

//   // getUsuario(documentoIdentidad: string): Observable<UsuarioDto> {
//   //   return this.http
//   //     .get<ApiResponse<UsuarioDto>>(`${this.baseUrl}/usuarios/detalle/${documentoIdentidad}/SGPS`)
//   //     .pipe(map((response) => response.data));
//   // }
// }
