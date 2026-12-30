import { Component, OnInit, signal } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { Api } from '../services/api';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { formatDate } from '@angular/common';
import { finalize } from 'rxjs';
import { NzEmptyModule } from 'ng-zorro-antd/empty';
import { Router } from '@angular/router';
import { AuthService } from '../services/auth.service';
@Component({
  imports: [NzCardModule, NzDatePickerModule, NzSelectModule, NzIconModule,
    NzTableModule, NzTagModule, NzGridModule, NzInputModule, NzButtonModule, ReactiveFormsModule, CommonModule,
    NzDatePickerModule, NzSelectModule, NzTableModule, NzTagModule, NzGridModule, NzInputModule, NzPaginationModule, NzEmptyModule],
  selector: 'app-check-in-out',
  styleUrl: './check-in-out.scss',
  templateUrl: './check-in-out.html',
})
export class CheckInOut implements OnInit {
  listData = signal<any[]>([]);
  dataThongke = signal<any>(null);

  pageIndex = signal(1);
  pageSize = signal(20);
  totalRecords = signal(0);
  SearchForm: FormGroup;
  readonly loadings = signal<boolean[]>([false, false]);
  isMobile = window.innerWidth < 576;
  CurrentUser: any = null;

  constructor(private api: Api,
    private message: NzMessageService,
    private formBuilder: FormBuilder,
    private router: Router,
    private authService: AuthService) {
    const today = new Date();
    const firstDayOfMonth = new Date(
      today.getFullYear(),
      today.getMonth(),
      1
    );
    this.SearchForm = this.formBuilder.group({
      fullName: [''],
      fromDate: [firstDayOfMonth],
      toDate: [today],
    });
  }

  async ngOnInit(): Promise<void> {
    const token = sessionStorage.getItem('token');
    if (token) {
      this.CurrentUser = this.parseJwt(token);
      this.authService.setCurrentUser(this.parseJwt(token));
      if (this.CurrentUser.RoleLevel > 3 && this.CurrentUser.PhongBan != "Hành chính nhân sự") {
        this.SearchForm.patchValue({
          fullName: this.CurrentUser.Fullname
        })
        this.SearchForm.get('fullName')?.disable();
      }

      await this.GetThongKeChamCong();
      await this.SearchData();
    } else {
      this.router.navigate(['']);
    }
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

  GetThongKeChamCong() {
    this.api.GetThongKeChamCong().subscribe({
      next: (res) => {
        this.dataThongke.set(res.data);
      }, error: (err) => {
        this.message.create("error", err.message);
      }
    })
  }

  SearchData() {
    var req = {
      pageIndex: this.pageIndex(),
      pageSize: this.pageSize(),
      fullName: this.SearchForm.controls['fullName'].value,
      fromDate: formatDate(
        this.SearchForm.controls['fromDate'].value,
        'yyyy-MM-dd',
        'en-US'
      ),
      toDate: formatDate(
        this.SearchForm.controls['toDate'].value,
        'yyyy-MM-dd',
        'en-US'
      ),
    };
    this.api.SearchDuLieuChamCong(req).subscribe({
      next: (res) => {

        if (res.status == "SUCCESS") {
          this.listData.set(res.data.data);
          this.totalRecords.set(res.data.totalRecords);
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
          this.listData.set([]);
          this.totalRecords.set(0);
        }
      }, error: (err) => {
        this.message.error("Lấy dữ liệu thất bại");
        this.listData.set([]);
        this.totalRecords.set(0);
      }
    });
  }

  ChangePageIndex(pageIndex: number) {
    this.pageIndex.set(pageIndex);
    this.SearchData();
  }

  ChangePageSize(pageSize: number) {
    this.pageSize.set(pageSize);
    this.SearchData();
  }

  SyncData(index: number) {
    this.loadings.update(loadings =>
      loadings.map((item, i) => i === index)
    );

    this.api.SyncChamCong().pipe(finalize(() => {
      this.loadings.update(loadings =>
        loadings.map((item, i) => i === index ? false : item)
      );
    })).subscribe({
      next: (res) => {
        if (res.status == "SUCCESS") {
          this.message.create("success", res.message);
          this.GetThongKeChamCong();
          this.SearchData();
        } else {
          this.message.error("Đồng bộ dữ liệu thất bại");
        }
      }, error: (err) => {
        this.message.error("Đồng bộ dữ liệu thất bại");
      }
    })
  }
}
