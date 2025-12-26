import {inject, Injectable} from '@angular/core';
import {HttpClient} from '@angular/common/http';
import {Observable} from 'rxjs';
import {ApiResponseDataZelda, ApiResponseOneZelda} from '../common/interface';

@Injectable({
  providedIn: 'root',
})
export class ZeldaService {

  private readonly http: HttpClient = inject(HttpClient);
  private readonly urlBase = 'https://botw-compendium.herokuapp.com/api/v3/compendium/';

  getAllZelda(category: string):Observable<ApiResponseDataZelda> {
    return this.http.get<ApiResponseDataZelda>(this.urlBase+'category/'+category);
  }

  getOneZelda(id: number):Observable<ApiResponseOneZelda> {
    return this.http.get<ApiResponseOneZelda>(this.urlBase+'entry/'+id);
  }

}
