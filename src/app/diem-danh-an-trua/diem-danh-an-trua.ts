import { CommonModule } from '@angular/common';
import { Component, OnInit, signal } from '@angular/core';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTableModule } from 'ng-zorro-antd/table';
import { Api } from '../services/api';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzCheckboxModule } from 'ng-zorro-antd/checkbox';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzIconModule } from 'ng-zorro-antd/icon';

@Component({
  imports: [
    CommonModule,
    NzGridModule,
    NzCardModule,
    NzTableModule,
    NzTagModule,
    NzDatePickerModule,
    ReactiveFormsModule,
    NzInputModule,
    NzButtonModule,
    NzCheckboxModule,
    NzSelectModule,
    NzIconModule
  ],
  selector: 'app-diem-danh-an-trua',
  styleUrl: './diem-danh-an-trua.scss',
  templateUrl: './diem-danh-an-trua.html',
})
export class DiemDanhAnTrua implements OnInit {
  listData = signal<any[]>([]);
  pageIndex = signal(1);
  pageSize = signal(200);
  totalRecords = signal(0);
  formSearch: FormGroup;
  selectedStatus = "Ăn cơm trưa";
  dataCount = signal<any>(null);
  isMobile = window.innerWidth < 768;
  constructor(
    private api: Api,
    private fb: FormBuilder,
    private message: NzMessageService,
  ) {
    const today = new Date();
    this.formSearch = this.fb.group({
      dateRegis: [today],
      fullName: [],
      // department: [],
      // status: ['Ăn cơm trưa'],
    });
  }
  ngOnInit(): void {
    this.GetDsDiemDanh();
    this.GetDataCount();
  }

  changeStatus(status: string) {
    this.selectedStatus = status;
    this.GetDsDiemDanh();
  }

  GetDataCount() {
    const date = this.formSearch.value.dateRegis;
    const dateRegis =
      date.getFullYear() +
      '-' +
      String(date.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(date.getDate()).padStart(2, '0');
    var req = {
      dateRegis: dateRegis
    }
    this.api.getDataCountDiemDanhAnTrua(req).subscribe({
      next: (res) => {
        console.log(res);
        if (res.status == "SUCCESS") {
          this.dataCount.set(res.data);
        }
      }, error: (err) => {
        this.message.create("error", err.message);
      }
    })
  }

  GetDsDiemDanh() {
    const date = this.formSearch.value.dateRegis;
    const dateRegis =
      date.getFullYear() +
      '-' +
      String(date.getMonth() + 1).padStart(2, '0') +
      '-' +
      String(date.getDate()).padStart(2, '0');
    var req = {
      pageIndex: this.pageIndex(),
      pageSize: this.pageSize(),
      dateRegis: dateRegis,
      fullName: this.formSearch.controls['fullName'].value,
      // department: this.formSearch.controls['department'].value,
      department: '',
      status: this.selectedStatus,
    };
    this.api.GetDsDiemDanhAnTrua(req).subscribe({
      next: (res) => {
        if (res.status == 'SUCCESS') {
          this.listData.set(res.data.data);
          this.totalRecords.set(res.totalRecords);
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
          this.listData.set([]);
          this.totalRecords.set(0);
        }
      },
      error: (err) => {
        this.message.create('error', 'Lỗi ' + err.message);
        this.listData.set([]);
        this.totalRecords.set(0);
      },
    });
    this.GetDataCount();
  }

  lstIdChecked: number[] = [];
  onCheckChange(checked: boolean, id: number) {
    if (checked) {
      this.lstIdChecked.push(id);
    } else {
      this.lstIdChecked = this.lstIdChecked.filter((v) => v !== id);
    }
  }

  confirmCheck(id: number) {
    this.lstIdChecked.push(id);
    var req = {
      LstId: this.lstIdChecked,
    }
    this.api.XacNhanAnTrua(req).subscribe({
      next: (res) => {
        if (res.status == 'SUCCESS') {
          this.message.create('success', res.message);

          this.GetDsDiemDanh();
          this.lstIdChecked = [];
        } else {
          this.message.create('error', res.message);
          this.lstIdChecked = [];
        }
      },
      error: (err) => {
        this.message.create('error', 'Lỗi ' + err.message);
        this.lstIdChecked = [];
      },
    });
  }

  confirmCheckMultiple() {
    if (this.lstIdChecked.length === 0) {
      this.message.create('warning', 'Vui lòng chọn ít nhất một mục để xác nhận.');
      return;
    }
    var req = {
      LstId: this.lstIdChecked,
    };
    this.api.XacNhanAnTrua(req).subscribe({
      next: (res) => {
        if (res.status == 'SUCCESS') {
          this.message.create('success', res.message);
          this.GetDsDiemDanh();
          this.lstIdChecked = [];
        } else {
          this.message.create('error', res.message);
          this.lstIdChecked = [];
        }
      },
      error: (err) => {
        this.message.create('error', 'Lỗi ' + err.message);
        this.lstIdChecked = [];
      },
    });
  }
}
