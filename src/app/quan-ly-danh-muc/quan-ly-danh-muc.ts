import { Component, OnInit, signal } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzTableModule } from 'ng-zorro-antd/table';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzInputModule } from 'ng-zorro-antd/input';
import { Api } from '../services/api';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';

@Component({
  imports: [NzCardModule, NzIconModule, NzGridModule, NzTabsModule, CommonModule, NzInputModule, NzPopconfirmModule,
    ReactiveFormsModule,
    NzButtonModule, NzTableModule, NzModalModule],
  selector: 'app-quan-ly-danh-muc',
  styleUrl: './quan-ly-danh-muc.scss',
  templateUrl: './quan-ly-danh-muc.html',
})
export class QuanLyDanhMuc implements OnInit {
  searchForm: FormGroup;
  listDepartment = signal<any[]>([]);
  loading = signal(false);
  isVisible = signal(false);
  Department: any = null;
  DepartmentForm: FormGroup;
  titleModal = "";

  constructor(private fb: FormBuilder, private api: Api, private message: NzMessageService) {
    this.searchForm = this.fb.group({
      keyword: ['']
    });
    this.DepartmentForm = this.fb.group({
      departmentName: ['', Validators.required],
      note: ['']
    });
  }
  ngOnInit(): void {
    this.search();
  }

  handleCancel() {
    this.isVisible.set(false);
  }

  handleOk() {
    if (this.DepartmentForm.invalid) {
      Object.values(this.DepartmentForm.controls).forEach(control => {
        control.markAsDirty();
        control.updateValueAndValidity();
      });
      return;
    }

    const data = this.DepartmentForm.value;

    if (this.titleModal == "Thêm phòng ban") {
      this.api.CreateDepartment(this.DepartmentForm.value).subscribe(res => {
        if (res.status == "SUCCESS") {
          this.message.create(res.status.toLowerCase(), res.message);
          this.isVisible.set(false);
          this.search();
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
        }
      })
    } else {
      var req = {
        id: this.Department.id,
        departmentName: this.DepartmentForm.controls['departmentName'].value,
        note: this.DepartmentForm.controls['note'].value
      };
      this.api.EditDepartment(req).subscribe(res => {
        if (res.status == "SUCCESS") {
          this.message.create(res.status.toLowerCase(), res.message);
          this.isVisible.set(false);
          this.search();
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
        }
      })

    }


  }

  search() {
    this.api.GetDepartment().subscribe({
      next: (res) => {
        if (res.status == "SUCCESS") {
          this.listDepartment.set(res.listData);
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
        }
      }, error: (err) => {
        this.message.error(err.message)
      }
    })
  }

  openModal() {
    this.isVisible.set(true);
    this.DepartmentForm.reset();
    this.titleModal = "Thêm phòng ban";
  }

  edit(item: any) {
    this.isVisible.set(true);
    this.DepartmentForm.reset();
    this.titleModal = "Sửa thông tin phòng ban";
    this.Department = item;
    this.DepartmentForm.patchValue({
      departmentName: item.departmentName,
      note: item.note
    });
  }
  delete(id: number) {
    this.api.DeleteDepartment(id).subscribe(res => {
      if (res.status == "SUCCESS") {
        this.message.create(res.status.toLowerCase(), res.message);
        this.search();
      } else {
        this.message.create(res.status.toLowerCase(), res.message);
      }
    })
  }
}
