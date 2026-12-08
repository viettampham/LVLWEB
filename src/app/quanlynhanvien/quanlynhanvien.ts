import { Component, OnInit, signal } from '@angular/core';
import { NzTableComponent } from 'ng-zorro-antd/table';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzDividerModule } from 'ng-zorro-antd/divider';
import { UserResponse } from '../../model/Responsemodel/UserResponse';
import { Api } from '../services/api';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzPaginationComponent } from 'ng-zorro-antd/pagination';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzInputDirective, NzInputWrapperComponent } from 'ng-zorro-antd/input';
import { NzFormControlComponent, NzFormDirective, NzFormItemComponent } from 'ng-zorro-antd/form';
import { NzIconDirective, NzIconService } from 'ng-zorro-antd/icon';
import { NzButtonComponent } from 'ng-zorro-antd/button';
import { NzPopconfirmDirective } from 'ng-zorro-antd/popconfirm';
import { NzPopconfirmModule } from 'ng-zorro-antd/popconfirm';
import { BookOutline } from '@ant-design/icons-angular/icons';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { RoleResponse } from '../../model/Responsemodel/RoleResponse';
import { NzRadioModule } from 'ng-zorro-antd/radio';
import { DepartmentResponse } from '../../model/Responsemodel/DepartmentResponse';
import { NzSwitchModule } from 'ng-zorro-antd/switch';
import { formatDate } from '@angular/common';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzTagModule } from 'ng-zorro-antd/tag';

@Component({
  imports: [
    NzTableComponent,
    NzTableModule,
    NzDividerModule,
    CommonModule,
    NzPaginationComponent,
    NzInputDirective,
    NzFormDirective,
    NzFormItemComponent,
    NzIconDirective,
    NzFormControlComponent,
    NzInputWrapperComponent,
    ReactiveFormsModule,
    FormsModule,
    NzButtonComponent,
    NzPopconfirmDirective,
    NzPopconfirmModule,
    NzIconModule,
    NzModalModule,
    NzGridModule,
    NzFormModule,
    NzDatePickerModule,
    NzSelectModule,
    NzRadioModule,
    NzSwitchModule,
    NzCardModule,
    NzTagModule
  ],
  selector: 'app-quanlynhanvien',
  styleUrl: './quanlynhanvien.scss',
  templateUrl: './quanlynhanvien.html',
})
export class Quanlynhanvien implements OnInit {

  SearchForm!: FormGroup;
  UpdateForm!: FormGroup;
  AddForm!: FormGroup;
  listOfData = signal<UserResponse[]>([]);
  pageIndex = signal(1);
  pageSize = signal(10);
  totalRecords = signal(0);
  readonly isVisible = signal(false);
  lstRole: RoleResponse[] = [];
  lstPhongBan = signal<DepartmentResponse[]>([]);
  lstQuanLyTT = signal<any[]>([]);
  isShowModalAddUser = signal(false);
  isShowModalChangePassword = signal(false);
  formChangePassword: FormGroup;
  isMobile = window.innerWidth < 768;
  constructor(
    private api: Api,
    private formBuilder: FormBuilder,
    private message: NzMessageService,
    private iconService: NzIconService,
  ) {
    this.iconService.addIcon(BookOutline);
    this.formChangePassword = this.formBuilder.group({
      codeUser: ['', [Validators.required]],
      newPass: ['', [Validators.required]]
    })
  }


  ngOnInit(): void {
    this.SearchForm = this.formBuilder.group({
      fullName: [''],
      userName: [''],
      email: [''],
      phoneNumber: [''],
      address: [''],
      gender: [''],
      status: [true],
      phongBan: [''],
    });

    this.UpdateForm = this.formBuilder.group({
      id: ['', [Validators.required]],
      fullName: ['', [Validators.required]],
      userName: ['', [Validators.required]],
      email: [''],
      phoneNumber: ['', [Validators.required]],
      address: ['', [Validators.required]],
      avatar: [''],
      dateOfBirth: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      cccd: ['', [Validators.required]],
      roleLevel: ['', [Validators.required]],
      phongBan: ['', [Validators.required]],
      trangThai: ['', [Validators.required]],
      directManagerCode: [''],
      cccdDate: ['', [Validators.required]],
      cccdAddress: ['', [Validators.required]],
    });

    this.AddForm = this.formBuilder.group({
      fullName: ['', [Validators.required]],
      userName: ['', [Validators.required]],
      email: [''],
      phoneNumber: ['', [Validators.required]],
      address: ['', [Validators.required]],
      avatar: [''],
      dateOfBirth: ['', [Validators.required]],
      gender: ['', [Validators.required]],
      cccd: ['', [Validators.required]],
      roleLevel: ['', [Validators.required]],
      phongBan: ['', [Validators.required]],
      password: ['', [Validators.required]],
      directManagerCode: [''],
      cccdDate: ['', [Validators.required]],
      cccdAddress: ['', [Validators.required]],
      hireDate: ['', [Validators.required]],
    });
    this.SearchUser();
    this.GetDSRole();
    this.GetPhongBan();
  }

  OpenModalAddUser() {
    this.UpdateForm.reset();
    this.isShowModalAddUser.set(true);
    this.UpdateForm.patchValue({
      trangThai: true
    })
    this.lstQuanLyTT.set([]);
  }

  onOpenChangePhongBan(e: any) {
    if (e == false) {
      var req = {
        phongBan: this.AddForm.controls["phongBan"].value,
        userRoleLevel: this.AddForm.controls["roleLevel"].value
      }
      this.api.GetmanagerDirect(req).subscribe({
        next: (res) => {
          if (res.status == "SUCCESS") {
            this.lstQuanLyTT.set(res.listData);
          }
        }, error: (err) => {
          this.message.create('error', err.message);
        }
      })
    }
  }

  onOpenChangePhongBanFormEdit(e: any) {
    if (e == false) {
      var req = {
        phongBan: this.UpdateForm.controls["phongBan"].value,
        userRoleLevel: this.UpdateForm.controls["roleLevel"].value
      }
      this.api.GetmanagerDirect(req).subscribe({
        next: (res) => {
          if (res.status == "SUCCESS") {
            this.lstQuanLyTT.set(res.listData);
          }
        }, error: (err) => {
          this.message.create('error', err.message);
        }
      })
    }
  }

  GetDSRole() {
    this.api.GetRole().subscribe(res => {
      if (res.status = "SUCCESS") {
        this.lstRole = res.listData;
      } else {
        this.message.create(res.status.toLowerCase(), res.message);
        this.lstRole = [];
      }
    })
  }

  GetPhongBan() {
    this.api.GetPhongBan().subscribe(res => {
      if (res.status == "SUCCESS") {
        this.lstPhongBan.set(res.listData);
      } else {
        this.lstPhongBan.set([]);
        this.message.create(res.status.toLowerCase(), res.message);
      }
    })
  }

  SearchUser() {
    var request = {
      pageIndex: this.pageIndex(),
      pageSize: this.pageSize(),
      fullName: this.SearchForm.controls['fullName'].value,
      userName: this.SearchForm.controls['userName'].value,
      email: this.SearchForm.controls['email'].value,
      phoneNumber: this.SearchForm.controls['phoneNumber'].value,
      address: this.SearchForm.controls['address'].value,
      gender: this.SearchForm.controls['gender'].value,
      status: this.SearchForm.controls['status'].value,
      phongBan: this.SearchForm.controls['phongBan'].value,
    };
    this.api.SearchUser(request).subscribe((res: any) => {
      if (res.status === 'SUCCESS') {
        this.listOfData.set(res.data.data);
        this.pageIndex.set(res.data.pageIndex);
        this.pageSize.set(res.data.pageSize);
        this.totalRecords.set(res.data.totalRecords);
      } else {
        this.message.error(res.message);
      }
    });
  }

  ChangePageIndex(pageIndex: number) {
    this.pageIndex.set(pageIndex);
    this.SearchUser();
  }

  ChangePageSize(pageSize: number) {
    this.pageSize.set(pageSize);
    this.SearchUser();
  }

  confirmDelete(id: number) {
    this.api.DeleteUser(id).subscribe((res: any) => {
      if (res.status === 'SUCCESS') {
        this.message.success(res.message);
        this.SearchUser();
      } else {
        this.message.error(res.message);
      }
    })
  }

  cancelDelete() { }

  openModalConfigUser(data: UserResponse) {
    this.lstQuanLyTT.set([]);
    this.UpdateForm.patchValue({
      id: data.id,
      fullName: data.fullName,
      userName: data.userName,
      email: data.email,
      phoneNumber: data.phoneNumber,
      address: data.address,
      avatar: data.avatar,
      dateOfBirth: data.dateOfBirth,
      gender: data.gender,
      cccd: data.cccd,
      roleLevel: data.roleLevel,
      phongBan: data.phongBan,
      trangThai: data.status,
      cccdAddress: data.cccdAddress,
      cccdDate: data.cccdDate,
    });
    var req = {
      phongBan: this.UpdateForm.controls["phongBan"].value,
      userRoleLevel: this.UpdateForm.controls["roleLevel"].value
    }
    this.api.GetmanagerDirect(req).subscribe({
      next: (res) => {
        if (res.status == "SUCCESS") {
          this.lstQuanLyTT.set(res.listData);
          this.UpdateForm.patchValue({
            directManagerCode: data.directManagerCode
          });

          console.log(data);
          console.log(this.UpdateForm.value);
        }
      }, error: (err) => {
        this.message.create('error', err.message);
      }
    })
    this.isVisible.set(true);
  }

  changePassword(data: UserResponse) {
    this.isShowModalChangePassword.set(true);
    this.formChangePassword.patchValue({
      codeUser: data.codeUser,
      newPass: ''
    })
  }

  handleCancel() {
    this.isVisible.set(false);
  }

  submitForm() {
    if (this.UpdateForm.valid) {

      this.UpdateForm.get('dateOfBirth')?.setValue(
        new Date(this.UpdateForm.get('dateOfBirth')?.value)
          .toISOString()
          .split('T')[0]
      );

      this.UpdateForm.get('cccdDate')?.setValue(
        new Date(this.UpdateForm.get('cccdDate')?.value)
          .toISOString()
          .split('T')[0]
      );

      this.api.UpdateUser(this.UpdateForm.value).subscribe(res => {
        if (res.status == "SUCCESS") {
          this.message.create(res.status.toLowerCase(), res.message);
          this.isVisible.set(false);
          this.SearchUser();
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
        }
      })
    } else {
      Object.values(this.UpdateForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
    }
  }

  changeTrangThai(checked: any): void {

  }

  handleCancelAddUser() {
    this.isShowModalAddUser.set(false);

  }

  handleCancelChangePassword() {
    this.isShowModalChangePassword.set(false);
  }

  handleOkChangePassword() {
    var req = {
      codeUser: this.formChangePassword.controls['codeUser'].value,
      newPass: this.formChangePassword.controls['newPass'].value
    }
    this.api.ChangePasswordByAdmin(req).subscribe({
      next: (res) => {
        if (res.status == "SUCCESS") {
          this.message.create(res.status.toLowerCase(), res.message);
          this.isShowModalChangePassword.set(false);
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
        }
      }, error: (err) => {
        this.message.create('error', err.message);
      }
    })
  }

  handleAddUser() {

    if (!this.AddForm.valid) {
      Object.values(this.AddForm.controls).forEach(control => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
      return;
    }

    var req = {
      fullName: this.AddForm.controls["fullName"].value,
      userName: this.AddForm.controls["userName"].value,
      email: this.AddForm.controls["email"].value,
      phoneNumber: this.AddForm.controls["phoneNumber"].value,
      address: this.AddForm.controls["address"].value,
      avatar: this.AddForm.controls["avatar"].value,
      dateOfBirth: formatDate(
        this.AddForm.value.dateOfBirth,
        'yyyy-MM-dd',
        'en-US'
      ),
      gender: this.AddForm.controls["gender"].value,
      cccd: this.AddForm.controls["cccd"].value,
      roleLevel: this.AddForm.controls["roleLevel"].value,
      phongBan: this.AddForm.controls["phongBan"].value,
      password: this.AddForm.controls["password"].value,
      directManagerCode: this.AddForm.controls["directManagerCode"].value,
      dateCCCD: formatDate(
        this.AddForm.value.dateCCCD,
        'yyyy-MM-dd',
        'en-US'
      ),
      addressCCCD: this.AddForm.controls["addressCCCD"].value,
    }

    this.api.RegisAccount(req).subscribe({
      next: (res) => {
        if (res.status == "SUCCESS") {
          this.message.create(res.status.toLowerCase(), res.message);
          this.isShowModalAddUser.set(false);
          this.SearchUser();
        } else {
          this.message.create(res.status.toLowerCase(), res.message);
        }
      }, error: (err) => {
        this.message.create('error', err.message);
      }
    })
  }


}
