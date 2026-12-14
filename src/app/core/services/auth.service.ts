import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, tap } from 'rxjs';

const API = 'http://test-demo.aemenersol.com/api';
const KEY = 'token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private http: HttpClient) {}

  login(username: string, password: string): Observable<string> {
    return this.http
      .post(`${API}/account/login`, { username, password }, { responseType: 'text' })
      .pipe(
        map(t => t.replace(/"/g, '')),
        tap(t => localStorage.setItem(KEY, t))
      );
  }

  logout() { localStorage.removeItem(KEY); }
  get token() { return localStorage.getItem(KEY); }
  isLoggedIn() { return !!this.token; }
}