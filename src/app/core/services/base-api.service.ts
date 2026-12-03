import { HttpClient, HttpParams } from '@angular/common/http';
import { Inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { API_URL } from '../tokens/api-url.token';

@Injectable()
export abstract class BaseApiService {
  protected constructor(
    protected readonly http: HttpClient,
    @Inject(API_URL) private readonly apiUrl: string,
  ) {}

  protected buildUrl(path: string): string {
    return `${this.apiUrl}/${path}`;
  }

  protected buildParams<T extends object>(params?: T): HttpParams {
    let httpParams = new HttpParams();

    if (!params) return httpParams;

    Object.entries(params).forEach(([key, value]) => {
      if (value !== undefined && value !== null) {
        httpParams = httpParams.set(key, String(value));
      }
    });

    return httpParams;
  }

  protected get<T>(path: string, params?: object): Observable<T> {
    return this.http.get<T>(this.buildUrl(path), {
      params: this.buildParams(params),
    });
  }

  protected post<T, B>(path: string, body: B): Observable<T> {
    return this.http.post<T>(this.buildUrl(path), body);
  }

  protected patch<T, B>(path: string, body: B): Observable<T> {
    return this.http.patch<T>(this.buildUrl(path), body);
  }

  protected delete<T>(path: string, params?: object): Observable<T> {
    return this.http.delete<T>(this.buildUrl(path), {
      params: this.buildParams(params),
    });
  }
}
