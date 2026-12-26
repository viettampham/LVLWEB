import { Component, OnInit, signal } from '@angular/core';
import { NzBreadCrumbComponent, NzBreadCrumbItemComponent } from 'ng-zorro-antd/breadcrumb';
import {
  NzContentComponent,
  NzFooterComponent,
  NzHeaderComponent,
  NzLayoutComponent,
  NzSiderComponent,
} from 'ng-zorro-antd/layout';
import { NzIconDirective } from 'ng-zorro-antd/icon';
import { NzMenuDirective, NzMenuItemComponent, NzSubMenuComponent } from 'ng-zorro-antd/menu';
import { RouterOutlet } from '@angular/router';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { NzDropdownModule } from 'ng-zorro-antd/dropdown';
import { AuthService } from '../services/auth.service';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzInputModule } from 'ng-zorro-antd/input';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { Api } from '../services/api';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzBadgeModule } from 'ng-zorro-antd/badge';
import { NzPopoverModule } from 'ng-zorro-antd/popover';
import { subscribe } from 'diagnostics_channel';


@Component({
  imports: [
    NzBreadCrumbComponent,
    NzBreadCrumbItemComponent,
    NzContentComponent,
    NzFooterComponent,
    NzHeaderComponent,
    NzIconDirective,
    NzLayoutComponent,
    NzMenuDirective,
    NzMenuItemComponent,
    NzSiderComponent,
    NzSubMenuComponent,
    RouterOutlet,
    CommonModule,
    NzAvatarModule,
    NzDropdownModule,
    NzModalModule,
    NzPopoverModule,
    NzFormModule,
    NzInputModule,
    ReactiveFormsModule,
    NzBadgeModule
  ],
  selector: 'app-home',
  styleUrl: './home.scss',
  templateUrl: './home.html',
})
export class Home implements OnInit {
  protected readonly date = new Date();
  breacums: string[] = [];
  CurrentUser: any = null;
  isShowModalChangePassword = signal(false);
  formChangePassword: FormGroup;
  isCollapsed = signal(true);
  soLuongDanhSach = signal(0);
  soLuongChoDuyet = signal(0);
  soLuongChoTiepNhan = signal(0);
  tongSoLuongNghiPhep = signal(0);
  dataNotification = signal<any[]>([]);
  visibleNotification = signal(false);
  totalCountNotification = signal(0);


  constructor(
    private router: Router,
    private authService: AuthService,
    private message: NzMessageService,
    private fb: FormBuilder,
    private api: Api,
  ) {
    this.formChangePassword = this.fb.group({
      currentPass: ['', [Validators.required]],
      newPass: ['', [Validators.required]],
      confirmNewPass: ['', [Validators.required]],
    });
  }

  ngOnInit(): void {
    const token = sessionStorage.getItem('token');

    if (token) {
      this.CurrentUser = this.parseJwt(token);
      this.authService.setCurrentUser(this.parseJwt(token));
      this.Getnotification();
      this.GetDsNotification();
    } else {
      this.router.navigate(['']);
    }
    // console.log('CurrentUser', this.CurrentUser);
  }

  clickMe(): void {
    this.visibleNotification.set(false);
  }

  change(value: boolean): void {
    console.log(value);
  }

  markAllAsRead() {

  }

  handleMarkNotificationRead(id: number) {
    console.log(id);
    this.api.MarkNotificationRead(id).subscribe(res => {
      if (res.status == "SUCCESS") {
        this.GetDsNotification();
      }
    });
  }

  Getnotification() {
    this.api.GetNotification(this.CurrentUser.CodeUser).subscribe({
      next: (res) => {
        if (res.status === "SUCCESS") {
          const data = res.listData ?? [];
          this.soLuongDanhSach.set(
            data.filter((x: any) =>
              x.menuName === "Danh sách phiếu"
            ).length
          );
          this.soLuongChoDuyet.set(
            data.filter((x: any) =>
              x.menuName === "Phê duyệt nghỉ phép"
            ).length
          );
          this.soLuongChoTiepNhan.set(
            data.filter((x: any) =>
              x.menuName === "Tiếp nhận nghỉ phép"
            ).length
          );
          this.tongSoLuongNghiPhep.set(this.soLuongDanhSach() + this.soLuongChoDuyet() + this.soLuongChoTiepNhan());
        }
      }
    });
  }

  handleLogOut() {
    this.router.navigate(['']);
    sessionStorage.clear();
  }

  changePassword() {
    this.isShowModalChangePassword.set(true);
  }

  onHandleGoTo(routerlink: string, breacum: string) {
    if (window.innerWidth < 992) {
      this.isCollapsed.set(true);
    }

    this.breacums = breacum.split(',');

    var req = {
      codeUser: this.CurrentUser.CodeUser,
      menuName: this.breacums[1]
    };
    console.log(req);

    this.api.MarkRead(req).subscribe(res => {
      if (res.status == "SUCCESS") {
        this.Getnotification();
      }
    })
    this.router.navigate([routerlink]);
  }

  parseJwt(token: string) {
    const base64Url = token.split('.')[1];
    const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');

    const jsonPayload = decodeURIComponent(
      atob(base64)
        .split('')
        .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
        .join(''),
    );

    return JSON.parse(jsonPayload);
  }

  handleCancel() {
    this.isShowModalChangePassword.set(false);
  }

  handleOk() {
    var req = {
      codeUser: this.CurrentUser.CodeUser,
      currentPass: this.formChangePassword.value.currentPass,
      newPass: this.formChangePassword.value.newPass,
      confirmNewPass: this.formChangePassword.value.confirmNewPass,
    };

    this.api.ChangePassword(req).subscribe({
      next: (res) => {
        if (res.status == 'SUCCESS') {
          this.message.create('success', 'Đổi mật khẩu thành công');
          this.handleLogOut();
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
        }
      },
      error: (err) => {
        this.message.create('error', err.message);
      },
    });
  }

  GetDsNotification() {
    this.api.GetDsNotification(this.CurrentUser.CodeUser).subscribe(res => {
      if (res.status == "SUCCESS") {
        this.dataNotification.set(res.listData);

        this.totalCountNotification.set(
          res.listData.filter((x: any) =>
            x.isRead === false
          ).length
        );
        this.Getnotification();
      }
    })
  }
}
