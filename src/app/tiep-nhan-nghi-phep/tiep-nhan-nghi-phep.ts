import { AfterViewInit, Component, OnInit, signal } from '@angular/core';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzInputModule } from 'ng-zorro-antd/input';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzAvatarModule } from 'ng-zorro-antd/avatar';
import { Api } from '../services/api';
import { NzMessageService } from 'ng-zorro-antd/message';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzSkeletonModule } from 'ng-zorro-antd/skeleton';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzStepsModule } from 'ng-zorro-antd/steps';
import { NzTimelineComponent, NzTimelineItemComponent } from 'ng-zorro-antd/timeline';
import { finalize } from 'rxjs';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzEmptyModule } from 'ng-zorro-antd/empty';

@Component({
  imports: [
    NzSelectModule,
    NzDatePickerModule,
    NzTableModule,
    NzTagModule,
    CommonModule,
    NzButtonModule,
    NzFormModule,
    NzInputModule,
    ReactiveFormsModule,
    NzAvatarModule,
    NzIconModule,
    NzPopconfirmModule,
    NzModalModule,
    NzSkeletonModule,
    NzCardModule,
    NzStepsModule,
    NzTimelineComponent,
    NzTimelineItemComponent,
    NzPaginationModule,
    NzEmptyModule
],
  selector: 'app-tiep-nhan-nghi-phep',
  styleUrl: './tiep-nhan-nghi-phep.scss',
  templateUrl: './tiep-nhan-nghi-phep.html',
})
export class TiepNhanNghiPhep implements OnInit {
  listData = signal<any[]>([]);
  selectedStatus = 'PENDING';
  dataCount = signal<any>(null);

  pageIndex = signal(1);
  pageSize = signal(10);
  totalRecords = signal(0);
  CurentUser: any;
  isShowModalReject = signal(false);
  tagetLeave: any;
  formReject: FormGroup;
  isVisible = signal(false);
  itemLeave = signal<any>(null);
  isLoading = signal(true);
  isMobile = window.innerWidth < 576;

  constructor(private api: Api, private message: NzMessageService, private authService: AuthService, private router: Router, private fb: FormBuilder) {
    this.formReject = this.fb.group({
      reasonReject: ["", [Validators.required]]
    })
  }

  async ngOnInit(): Promise<void> {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.CurentUser = this.authService.getCurrentUser();
      await this.LoadCountMenuTiepNhan();
      await this.loadData();
    } else {
      this.router.navigate(['']);
    }
  }

  onChangeStatus(status: string): void {
    this.selectedStatus = status;
    this.loadData();
  }

  LoadCountMenuTiepNhan() {
    this.api.GetCountMenuTiepNhan().subscribe({
      next: (res) => {
        if (res.status == 'SUCCESS') {
          this.dataCount.set(res.data);
        } else {
          this.dataCount.set(0);
        }
      },
      error: (err) => {
        this.dataCount.set(0);
      },
    })
  }

  loadData() {
    var req = {
      pageIndex: this.pageIndex(),
      pageSize: this.pageSize(),
      status: this.selectedStatus
    }
    this.api.GetListTiepNhan(req).subscribe({
      next: (res) => {
        if (res.status == 'SUCCESS') {
          this.listData.set(res.data.data);
          this.totalRecords.set(res.data.totalRecords);
          console.log(this.totalRecords());
        } else {
          this.listData.set([]);
          this.totalRecords.set(0);
          this.message.error('Failed to load data');
        }
      },
      error: (err) => {
        this.listData.set([]);
        this.totalRecords.set(0);
        this.message.error('An error occurred while loading data');
      },
    })
  }

  ConvertDate(dateTimeString: string) {
    if (dateTimeString == "" || dateTimeString == null) {
      return "Chờ phân công";
    }

    const date = new Date(dateTimeString);
    const result =
      String(date.getDate()).padStart(2, '0') + '/' +
      String(date.getMonth() + 1).padStart(2, '0') + '/' +
      date.getFullYear()
      ;

    return result;
  }

  handleTiepNhan(codeLeave: string) {
    var req = {
      codeLeave: codeLeave,
      codeUserTiepNhan: this.CurentUser.CodeUser
    }
    this.api.TiepNhanDon(req).subscribe({
      next: (res) => {
        if (res.status == "SUCCESS") {
          this.message.create('success', res.message);
          this.LoadCountMenuTiepNhan();
          this.loadData();
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
        }
      }, error: (err) => {
        this.message.create('error', err.message);
      }
    })
  }

  OpenComment(leave: any) {
    this.isShowModalReject.set(true);
    this.tagetLeave = leave;
  }

  confirmHuyTiepNhan() {
    console.log(this.tagetLeave);
    var req = {
      idLeave: this.tagetLeave.id,
      codeAction: this.CurentUser.CodeUser,
      comment: this.formReject.controls["reasonReject"].value
    }

    this.api.CancleLeaveRequest(req).subscribe({
      next: (res) => {
        this.message.create(res.status.toLowerCase(), res.message);
        if (res.status == "SUCCESS") {
          this.isShowModalReject.set(false);
          this.LoadCountMenuTiepNhan();
          this.loadData();
        }
      }, error: (err) => {
        this.message.create('error', "Lỗi " + err.message);
      }
    })
  }

  cancelHuyTiepNhan() {
    this.tagetLeave = "";
    this.isShowModalReject.set(false);
  }

  handleCancel() {
    this.isVisible.set(false);
  }

  ViewDetail(code: string) {
    this.isLoading.set(true)
    this.api.GetLeaveItem(code).pipe(finalize(() => this.isLoading.set(false))).subscribe({
      next: (res) => {
        this.itemLeave.set(res.data);
        this.isVisible.set(true);
      }, error: (err) => {
        this.message.create("error", "Lỗi " + err.message);
      }
    })
  }
  ChangePageIndex(pageIndex: number) {
    this.pageIndex.set(pageIndex);
    this.loadData();
  }

  ChangePageSize(pageSize: number) {
    this.pageSize.set(pageSize);
    this.loadData();
  }

  getLeaveDates(dayLeaves: string | null): string[] {
    if (!dayLeaves) return [];

    return dayLeaves
      .split(',')
      .map(x => x.trim())
      .filter(x => x !== '');
  }
}
