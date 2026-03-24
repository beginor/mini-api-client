import { Component, inject, OnInit } from '@angular/core';
import { APP_BASE_HREF } from '@angular/common';
import { RouterModule } from '@angular/router';

import { NzIconService } from 'ng-zorro-antd/icon';
import { NzLayoutModule } from 'ng-zorro-antd/layout';

import { Account } from 'app-shared';

import { Ui } from './common/services/ui';
import { Sidebar } from './common/sidebar/sidebar';
import { Header } from './common/header/header';

@Component({
    selector: 'app-root',
    imports: [
        RouterModule,
        NzLayoutModule,
        Sidebar,
        Header,
    ],
    templateUrl: './app.html',
    styleUrl: './app.css'
})
export class App implements OnInit {

    private appBaseHref = inject<string>(APP_BASE_HREF);
    private nzIconService = inject(NzIconService);
    protected ui = inject(Ui);
    protected account = inject(Account);

    public ngOnInit(): void {
        this.account.token = '1234567890';
        this.account.getAccountInfo().subscribe({
            // eslint-disable-next-line @typescript-eslint/no-unused-vars
            next: _val => {
                console.log(_val);
            }
        });
        this.nzIconService.changeAssetsSource(this.appBaseHref);
    }


}
