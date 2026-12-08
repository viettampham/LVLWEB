import { Component, signal } from '@angular/core';
import { NzCardModule } from 'ng-zorro-antd/card';
import { NzGridModule } from 'ng-zorro-antd/grid';
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzTabsModule } from 'ng-zorro-antd/tabs';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzTableModule } from 'ng-zorro-antd/table';
import { FormBuilder, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { NzInputModule } from 'ng-zorro-antd/input';

@Component({
  imports: [NzCardModule, NzIconModule, NzGridModule, NzTabsModule, CommonModule,NzInputModule,
    ReactiveFormsModule, 
    NzButtonModule, NzTableModule],
  selector: 'app-quan-ly-danh-muc',
  styleUrl: './quan-ly-danh-muc.scss',
  templateUrl: './quan-ly-danh-muc.html',
})
export class QuanLyDanhMuc {
  searchForm: FormGroup;
  listDepartment = signal<any[]>([]);
  loading = signal(false);

  constructor(private fb:FormBuilder){
    this.searchForm = this.fb.group({
      keyword: ['']
    })
  }

  search(){
    
  }
  
  openModal(){
    
  }

  edit(item: any){

  }
  delete(item:any){

  }
}
