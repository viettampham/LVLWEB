import { Component, OnInit, signal } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzUploadComponent } from 'ng-zorro-antd/upload';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { NzAlertModule } from 'ng-zorro-antd/alert';
import { NzTableModule } from 'ng-zorro-antd/table';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzUploadModule, type NzUploadFile } from 'ng-zorro-antd/upload';
import { CommonModule, formatDate } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzInputModule } from 'ng-zorro-antd/input';
import { Api } from '../services/api';
import { AuthService } from '../services/auth.service';
import { Router } from '@angular/router';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  imports: [
    NzCardModule,
    NzGridModule,
    NzDatePickerModule,
    NzUploadModule,
    CommonModule,
    NzButtonModule,
    ReactiveFormsModule,
    NzFormModule,
    NzInputModule,
    NzIconModule,
    NzUploadComponent,
    NzDividerModule,
    NzAlertModule,
    NzTableModule,
    NzModalModule,
    NzSelectModule,
  ],
  selector: 'app-regis-for-lunch',
  styleUrl: './regis-for-lunch.scss',
  templateUrl: './regis-for-lunch.html',
})
export class RegisForLunch implements OnInit {
  listDetail = signal<any[]>([]);
  lstRegis = signal<any[]>([]);
  formRegis: FormGroup;
  searchForm: FormGroup;
  isVisible = signal(false);
  isVisibleDS = signal(false);
  lstDataDetailByID = signal<any[]>([]);

  pageIndex = signal(1);
  pageSize = signal(10);
  totalRecords = signal(0);
  CurentUser: any;
  lstPhongBan = signal<any[]>([]);
  isDisable = true;

  constructor(
    private fb: FormBuilder,
    private message: NzMessageService,
    private authService: AuthService,
    private api: Api,
    private router: Router,
  ) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    this.formRegis = this.fb.group({
      department: ['', Validators.required],
      dateRegis: [tomorrow, Validators.required],
      quantity: [0, Validators.required],
    });
    this.searchForm = this.fb.group({
      department: [''],
      dateRegis: [today],
    });
  }

  async ngOnInit(): Promise<void> {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.CurentUser = this.authService.getCurrentUser();
      this.formRegis.patchValue({
        department: this.CurentUser.PhongBan,
      });
      if (
        this.CurentUser.PhongBan == 'Hành chính nhân sự' ||
        this.CurentUser.RoleLevel == '1' ||
        this.CurentUser.RoleLevel == '2'
      ) {
        this.isDisable = false;
      }
      this.GetDsPhongBan();
      this.searchForm.patchValue({
        department: this.CurentUser.PhongBan,
      });
      this.handleSearchRegisForLunch();
    } else {
      this.router.navigate(['']);
    }
  }

  OpenModal() {
    this.isVisible.set(true);
    this.formRegis.patchValue({
      quantity: 0,
    });
  }

  save() {
    if (this.formRegis.invalid) {
      Object.values(this.formRegis.controls).forEach((control) => {
        control.markAsDirty();
        control.updateValueAndValidity();
      });
      return;
    }
    this.handleRegis();
  }

  downloadTemplate() {}

  selectedFile!: File;

  beforeUpload = (item: any) => {
    return (file: NzUploadFile): boolean => {
      this.importFile(file as any, item.id);
      return false;
    };
  };

  importFile(file: File, idRegis: string): void {
    console.log('Selected file:', file);
    console.log('IdRegis:', idRegis);
    const formData = new FormData();
    formData.append('IdRegis', idRegis);
    formData.append('CodeUser', this.CurentUser.CodeUser);
    formData.append('file', file);

    this.api.importListLunch(formData).subscribe({
      next: (res) => {
        console.log(res);
        this.message.success('Import thành công');
      },
      error: (err) => {
        console.error(err);
        this.message.error('Import thất bại');
      },
    });
  }

  handleCancel() {
    this.isVisible.set(false);
  }

  handleRegis() {
    const date = this.formRegis.value.dateRegis;

    const dateRegis =
      date.getFullYear() +
      '-' +
      String(date.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(date.getDate()).padStart(2, '0');
    var req = {
      department: this.formRegis.controls['department'].value,
      dateRegis: dateRegis,
      quantity: this.formRegis.controls['quantity'].value,
      codeUser: this.CurentUser.CodeUser,
    };

    this.api.RegisForLunch(req).subscribe({
      next: (res) => {
        this.message.create(res.status.toLowerCase(), res.message);
        if (res.status == 'SUCCESS') {
          this.handleSearchRegisForLunch();
          this.isVisible.set(false);
        }
      },
      error: (err) => {
        this.message.create('error', 'Lỗi ' + err.message);
      },
    });
  }

  handleSearchRegisForLunch() {
    const date = this.searchForm.value.dateRegis;

    const dateRegis =
      date.getFullYear() +
      '-' +
      String(date.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(date.getDate()).padStart(2, '0');
    var req = {
      pageIndex: this.pageIndex(),
      pageSize: this.pageSize(),
      department: this.searchForm.controls['department'].value,
      dateRegis: dateRegis,
    };

    this.api.GetpagingRegisForLunch(req).subscribe({
      next: (res) => {
        if (res.status == 'SUCCESS') {
          this.lstRegis.set(res.data.data);
          this.totalRecords.set(res.totalRecords);
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
          this.lstRegis.set([]);
          this.totalRecords.set(0);
        }
      },
      error: (err) => {
        this.message.create('error', 'Lỗi ' + err.message);
        this.lstRegis.set([]);
        this.totalRecords.set(0);
      },
    });
  }

  GetDsPhongBan() {
    this.api.GetPhongBan().subscribe((res) => {
      if (res.status == 'SUCCESS') {
        this.lstPhongBan.set(res.listData);
      } else {
        this.lstPhongBan.set([]);
        this.message.create(res.status.toLowerCase(), res.message);
      }
    });
  }

  viewDetails(id: number) {
    this.api.GetDetailRegisForLunchById({ id }).subscribe({
      next: (res) => {
        this.lstDataDetailByID.set(res.listData);
        this.isVisibleDS.set(true);
      },
      error: (err) => {
        this.message.create('error', 'Lỗi ' + err.message);
        this.lstDataDetailByID.set([]);
      },
    });
  }
  handleCancelDS() {
    this.isVisibleDS.set(false);
  }
}
