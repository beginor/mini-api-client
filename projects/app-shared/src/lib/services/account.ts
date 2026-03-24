import { Injectable, signal, computed, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, map, catchError } from 'rxjs';

import { API_ROOT } from '../inject-tokens';

@Injectable({
    providedIn: 'root'
})
export class Account {

    public current = signal<AccountInfo>(
        {
            id: '',
            userName: '',
            givenName: '',
            roles: { },
            privileges: { }
        }
    );

    public fullName = computed(() => {
        const account = this.current();
        if (account.id) {
            const fullname = [];
            if (account.surname) {
                fullname.push(account.surname);
            }
            if (account.givenName) {
                fullname.push(account.givenName);
            }
            if (fullname.length === 0) {
                fullname.push(account.userName);
            }
            return fullname.join('');
        }
        else {
            return '匿名用户';
        }
    }, );

    public get token(): string {
        return sessionStorage.getItem(this.tokenKey) ?? '';
    }
    public set token(value: string) {
        if (value) {
            sessionStorage.setItem(this.tokenKey, value);
        }
    }

    private get tokenKey(): string {
        return `Bearer:${this.apiRoot}`;
    }

    private http = inject(HttpClient);
    private apiRoot = inject(API_ROOT);

    private readonly KEEP_ONLINE_DELAY_TIME = 1000 * 60 * 5;

    constructor() {
        setTimeout(
            () => this.keepOnline(),
            this.KEEP_ONLINE_DELAY_TIME
        );
    }

    private keepOnline(): void {
        this.getAccountInfo().subscribe({
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            next: _val => {
                // console.log(_val);
                setTimeout(
                    () => this.keepOnline(),
                    this.KEEP_ONLINE_DELAY_TIME
                );
            },
            error: ex => {
                console.error(ex);
                setTimeout(
                    () => this.keepOnline(),
                    this.KEEP_ONLINE_DELAY_TIME
                );
            }
        });
    }

    public getAccountInfo(): Observable<AccountInfo> {
        let url = `${this.apiRoot}/account`;
        const tmpToken = sessionStorage.getItem('tmpToken');
        if (tmpToken) {
            url += `?tmpToken=${tmpToken}`;
            sessionStorage.removeItem('tmpToken');
        }
        return this.http.get<AccountInfo>(url).pipe(
            map(account => {
                if (account.token) {
                    this.token = account.token;
                    delete account.token;
                }
                const currAccount = this.current();
                if (currAccount.id !== account.id) {
                    this.current.set(account);
                }
                return account;
            }),
            catchError(err => {
                console.error(err);
                sessionStorage.removeItem(this.tokenKey);
                throw err;
            })
        );
    }

    public addAuthTokenTo(headers: Record<string, string>): void {
        if (this.token) {
            headers['Authorization'] = `$Token ${this.token}`
        }
    }

}

export interface AccountInfo {
    id: string;
    userName?: string;
    givenName?: string;
    surname?: string;
    roles: Record<string, boolean>;
    privileges: Record<string, boolean>;
    token?: string;
}
