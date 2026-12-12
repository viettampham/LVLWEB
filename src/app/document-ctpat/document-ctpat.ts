import { Component, OnInit, signal } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzSelectModule } from 'ng-zorro-antd/select';
import { NzTableModule } from 'ng-zorro-antd/table';
import { NzTagModule } from 'ng-zorro-antd/tag';
import { CommonModule } from '@angular/common';
import { NzInputModule } from 'ng-zorro-antd/input';
import { NzStatisticModule } from 'ng-zorro-antd/statistic';
import { Api } from '../services/api';
import { NzModalModule } from 'ng-zorro-antd/modal';
import { NzFormModule } from 'ng-zorro-antd/form';
import { NzDatePickerModule } from 'ng-zorro-antd/date-picker';
import { NzUploadFile, NzUploadModule } from 'ng-zorro-antd/upload';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { NzMessageService } from 'ng-zorro-antd/message';
import { NzPaginationModule } from 'ng-zorro-antd/pagination';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzPopconfirmDirective } from 'ng-zorro-antd/popconfirm';

@Component({
  imports: [NzCardModule,
    NzButtonModule,
    NzSelectModule,
    NzTableModule,
    NzTagModule,
    CommonModule,
    NzInputModule,
    NzStatisticModule,
    NzModalModule,
    NzFormModule,
    NzDatePickerModule,
    ReactiveFormsModule,
    FormsModule, NzIconModule,
    NzUploadModule, NzPaginationModule, NzPopconfirmDirective],
  selector: 'app-document-ctpat',
  styleUrl: './document-ctpat.scss',
  templateUrl: './document-ctpat.html',
})
export class DocumentCtpat implements OnInit {
  listDocument = signal<any[]>([]);
  isVisible = signal(false);
  formAddDocument: FormGroup;
  fileImport: File | null = null;
  fileList: NzUploadFile[] = [];
  lstDepartment = signal<any[]>([]);
  pageIndex = signal(1);
  pageSize = signal(10);
  totalRecords = signal(0);
  keyword: string = '';
  phongban: string = '';

  constructor(private api: Api, private fb: FormBuilder, private message: NzMessageService) {
    this.formAddDocument = this.fb.group({
      documentName: [{ value: '', disabled: true }],
      department: ['', Validators.required],
      note: [],
    })
  }

  ShowModal() {
    this.isVisible.set(true);
    this.formAddDocument.reset();
    this.fileImport = null;
    this.fileList = [];
  }

  beforeUpload = (file: NzUploadFile): boolean => {
    console.log(file);
    this.fileImport = file as any;
    this.fileList = [file];
    this.formAddDocument.patchValue({
      documentName: file.name
    })
    return false;
  };

  ngOnInit(): void {
    this.GetdsPhongban();
    this.SearchData();
  }

  AddDocument() {

  }

  handleCancel() {
    this.isVisible.set(false);
  }

  handleOk() {
    if (!this.formAddDocument.valid) {
      Object.values(this.formAddDocument.controls).forEach((control) => {
        if (control.invalid) {
          control.markAsDirty();
          control.updateValueAndValidity({ onlySelf: true });
        }
      });
      return
    }
    if (!this.fileImport) {
      this.message.error('Vui lòng chọn file');
      return;
    }
    const formData = new FormData();
    formData.append('DocumentName', this.formAddDocument.controls['documentName'].value);
    formData.append('FileDoc', this.fileImport);
    formData.append('Department', this.formAddDocument.controls['department'].value);
    formData.append('Note', this.formAddDocument.controls['note'].value);
    this.api.AddDocumentCtpat(formData).subscribe({
      next: (res) => {
        this.message.create(res.status.toLowerCase(), res.message);
        if (res.status == "SUCCESS") {
          this.isVisible.set(false);
          this.SearchData();
        }
      }, error: (err) => {
        this.message.create("error", err.message);
      }
    })
  }

  GetdsPhongban() {
    this.api.GetPhongBan().subscribe({
      next: (res) => {
        if (res.status == "SUCCESS") {
          this.lstDepartment.set(res.listData);
        } else {
          this.lstDepartment.set([]);
          this.message.create(res.status.toLowerCase(), res.message);
        }
      }, error: (err) => {
        this.lstDepartment.set([]);
        this.message.create('error', err.message);
      }
    })
  }

  ChangePageIndex(pageIndex: number) {
    this.pageIndex.set(pageIndex);
    this.SearchData();
  }

  ChangePageSize(pageSize: number) {
    this.pageIndex.set(1);
    this.pageSize.set(pageSize);
    this.SearchData();
  }
  SearchData() {
    var req = {
      pageIndex: this.pageIndex(),
      pageSize: this.pageSize(),
      docName: this.keyword,
      department: this.phongban,
    }

    this.api.SearchDocumentCtpat(req).subscribe({
      next: (res) => {
        if (res.status == "SUCCESS") {
          this.listDocument.set(res.data.data);
          this.totalRecords.set(res.data.totalRecords);
        } else {
          this.listDocument.set([]);
          this.totalRecords.set(0);
          this.message.create(res.status.toLowerCase(), res.message);
        }
      }, error: (err) => {
        this.listDocument.set([]);
        this.totalRecords.set(0);
        this.message.create("error", err.message);
      }
    })
  }

  confirmDelete(id: number) {
    this.api.DeleteDocument(id).subscribe({
      next: (res) => {
        this.message.create(res.status.toLowerCase(), res.message);
        this.SearchData();
      }, error: (err) => {
        this.message.create("error", err.message);
      }
    })
  }
  cancelDelete() {

  }

  DowloadFile(pathDocument: string) {
  this.api.DowloadDocument(pathDocument)
    .subscribe(blob => {
      const url = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = pathDocument.split('\\').pop() ?? 'document';
      a.click();
      window.URL.revokeObjectURL(url);
    });
}
}
