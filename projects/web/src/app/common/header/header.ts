import { Component, inject } from '@angular/core';
import { RouterModule } from '@angular/router';

import { NzBreadCrumbModule} from 'ng-zorro-antd/breadcrumb';
import { NzDropdownModule } from 'ng-zorro-antd/dropdown';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzButtonModule } from 'ng-zorro-antd/button';

import { Ui } from '../services/ui';
import { Account } from 'app-shared';


@Component ({
    selector: 'app-header',
    imports: [
        RouterModule,
        NzBreadCrumbModule,
        NzDropdownModule,
        NzIconModule,
        NzButtonModule,
    ],
    templateUrl: './header.html',
    styleUrl: './header.css'
})
export class Header {

    protected ui: Ui = inject(Ui);
    protected account = inject(Account);

}
