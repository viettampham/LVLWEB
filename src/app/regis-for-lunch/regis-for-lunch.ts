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

@Component({
  imports: [NzCardModule, NzGridModule, NzDatePickerModule, NzUploadModule, CommonModule, NzButtonModule,
    ReactiveFormsModule, NzFormModule, NzInputModule,
    NzUploadComponent, NzDividerModule, NzAlertModule, NzTableModule, NzModalModule],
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

  pageIndex = signal(1);
  pageSize = signal(10);
  totalRecords = signal(0);
  CurentUser: any;

  constructor(private fb: FormBuilder, private message: NzMessageService, private authService: AuthService, private api: Api, private router: Router) {
    const today = new Date();
    const tomorrow = new Date(today);
    tomorrow.setDate(today.getDate() + 1);
    this.formRegis = this.fb.group({
      department: ['', Validators.required],
      dateRegis: [tomorrow, Validators.required],
      quantity: [0, Validators.required]
    });
    this.searchForm = this.fb.group({
      department: [''],
      dateRegis: [today]
    })
  }

  async ngOnInit(): Promise<void> {
    const user = this.authService.getCurrentUser();
    if (user) {
      this.CurentUser = this.authService.getCurrentUser();
      this.formRegis.patchValue({
        department: this.CurentUser.PhongBan
      })
      this.handleSearchRegisForLunch();
    } else {
      this.router.navigate(['']);
    }
  }

  OpenModal() {
    this.isVisible.set(true);
    this.formRegis.patchValue({
      quantity:0
    })
  }

  save() {
    if (this.formRegis.invalid) {
      Object.values(this.formRegis.controls).forEach(control => {
        control.markAsDirty();
        control.updateValueAndValidity();
      });
      return;
    }
    this.handleRegis();
  }

  downloadTemplate() {

  }

  selectedFile!: File;

  beforeUpload = (file: NzUploadFile): boolean => {
    const isPng = file.type === 'image/png';
    if (!isPng) {
      this.message.error('You can only upload png file!');
    }
    return isPng;
  };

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
      department: this.formRegis.controls["department"].value,
      dateRegis: dateRegis,
      quantity: this.formRegis.controls["quantity"].value,
      codeUser: this.CurentUser.CodeUser
    }

    this.api.RegisForLunch(req).subscribe({
      next: (res) => {
        this.message.create(res.status.toLowerCase(), res.message);
        if (res.status == "SUCCESS") {
          this.handleSearchRegisForLunch();
          this.isVisible.set(false);
        }
      }, error: (err) => {
        this.message.create('error', "Lỗi " + err.message);
      }
    })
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
      department: this.searchForm.controls["department"].value,
      dateRegis: dateRegis
    }

    this.api.GetpagingRegisForLunch(req).subscribe({
      next: (res) => {
        this.message.create(res.status.toLowerCase(), res.message);
        if (res.status == "SUCCESS") {
          this.lstRegis.set(res.data.data);
          this.totalRecords.set(res.totalRecords);
        } else {
          this.lstRegis.set([]);
          this.totalRecords.set(0);
        }
      }, error: (err) => {
        this.message.create('error', "Lỗi " + err.message);
        this.lstRegis.set([]);
        this.totalRecords.set(0);
      }
    })
  }

}
