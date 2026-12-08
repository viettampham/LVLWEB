import { Routes } from '@angular/router';
import { Login } from './login/login';
import { Home } from './home/home';
import { Quanlynhanvien } from './quanlynhanvien/quanlynhanvien';
import { CartonCounter } from './carton-counter/carton-counter';
import { Storage } from './storage/storage';
import { Photo } from './photo/photo';
import { News } from './news/news';
import { Dailycheck } from './dailycheck/dailycheck';
import { Mobilecheck } from './mobilecheck/mobilecheck';
import { Hisdaily } from './hisdaily/hisdaily';
import { Ctpatcre } from './ctpatcre/ctpatcre';
import { Dangkynghiphep } from './dangkynghiphep/dangkynghiphep';
import { Listleave } from './listleave/listleave';
import { Approveleave } from './approveleave/approveleave';
import { ReportLeave } from './report-leave/report-leave';
import { TiepNhanNghiPhep } from './tiep-nhan-nghi-phep/tiep-nhan-nghi-phep';
import { CheckInOut } from './check-in-out/check-in-out';
import { RegisForLunch } from './regis-for-lunch/regis-for-lunch';
import { DiemDanhAnTrua } from './diem-danh-an-trua/diem-danh-an-trua';
import { QuanLyDanhMuc } from './quan-ly-danh-muc/quan-ly-danh-muc';
import { DocumentCtpat } from './document-ctpat/document-ctpat';
export const routes: Routes = [
  {
    path: 'home',
    component: Home,
    children: [
      {
        path: 'quanlynhanvien',
        component: Quanlynhanvien,
      },
      {
        path: 'demthungcarton',
        component: CartonCounter,
      },
      {
        path: 'luutruanh',
        component: Storage,
      },
      {
        path: 'takephotocont',
        component: Photo,
      },{
        path: 'quanlytintuc',
        component: News,
      },
      {
        path: 'dailycheck',
        component: Dailycheck,
      },
      {
        path: 'mobilecheck',
        component: Mobilecheck,
      },
      {
        path: 'hisdaily',
        component: Hisdaily,
      },
      {
        path: 'ctpat-criteria',
        component: Ctpatcre,
      },
      {
        path: 'dangkinghiphep',
        component: Dangkynghiphep,
      },
      {
        path: 'danhsachphieu',
        component: Listleave,
      },
      {
        path: 'pheduyetnghiphep',
        component: Approveleave,
      },
      {
        path: 'baocaonghiphep',
        component: ReportLeave,
      },
      {
        path: 'tiepnhannghiphep',
        component: TiepNhanNghiPhep,
      },
      {
        path: 'checkinout',
        component: CheckInOut,
      },
      {
        path: 'regisforluch',
        component: RegisForLunch,
      },
      {
        path: 'diemdanhantrua',
        component: DiemDanhAnTrua,
      },
      {
        path: 'quanlydanhmuc',
        component: QuanLyDanhMuc,
      },
      {
        path: 'ctpat-document',
        component: DocumentCtpat,
      },
    ],
  },
  {
    path: '',
    component: Login,
  },
];
