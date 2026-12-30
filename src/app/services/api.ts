import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonResponseModal } from '../../model/Responsemodel/CommonResponseModal';
import { SearchUserModel } from '../../model/RequestModel/SearchUserModel';
import { PagingResponse } from '../../model/Responsemodel/PagingResponse';
import { UserResponse } from '../../model/Responsemodel/UserResponse';
import { environment } from '../enviroment/enviroment';
import { AuthenticationRequest } from '../../model/RequestModel/AuthenticationRequest';
import { SearchContRequest } from '../../model/RequestModel/SearchContRequest';
import { ContModal } from '../../model/Responsemodel/ContModal';
import { DeclareContRequest } from '../../model/RequestModel/DeclareContRequest';
import { ConImageResponseWithIDCont } from '../../model/RequestModel/ConImageResponseWithIDCont';
import { CreateAuditRequest } from '../../model/RequestModel/CreateAuditRequest';
import { UpdateUserRequest } from '../../model/RequestModel/UpdateUserRequets';

@Injectable({
  providedIn: 'root',
})
export class Api {
  private httpClient = inject(HttpClient);

  SearchUser = (request: SearchUserModel) => {
    return this.httpClient.post<CommonResponseModal<PagingResponse<UserResponse>>>(
      `${environment.api_domain}/api/User/search-user`,
      request,
    );
  };

  SearchCont = (request: SearchContRequest) => {
    return this.httpClient.post<CommonResponseModal<PagingResponse<ContModal>>>(
      `${environment.api_domain}/api/DeclareCont/get-declare-cont`,
      request,
    );
  };

  DeclareCont = (request: DeclareContRequest) => {
    return this.httpClient.post<CommonResponseModal<ConImageResponseWithIDCont>>(
      `${environment.api_domain}/api/DeclareCont/declare-cont`,
      request,
    );
  };

  Authentication = (request: AuthenticationRequest) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/authentication`, request);
  };

  DeleteUser = (id: number) => {
    return this.httpClient.delete<any>(`${environment.api_domain}/api/User/delete-user${id}`);
  };

  DownloadImage = (id: number) => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/DeclareCont/download-folder/${id}`,
      { responseType: 'blob' as 'json' },
    );
  };

  AddImagetoCont = (request: FormData) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/DeclareCont/add-image-to-cont`,
      request,
    );
  };

  CreateAudit = (request: CreateAuditRequest) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/Audit/create-audit`, request);
  };

  GetAudit = (request: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/Audit/get-audit`, request);
  };

  DeleteAudit = (id: number) => {
    return this.httpClient.delete<any>(`${environment.api_domain}/api/Audit/delete-audit/${id}`);
  };

  GetOperationStandard = () => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/Audit/get-all-operationstandard`,
    );
  };

  GetDetechIssue = (id: number) => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/Audit/get-detechissue?id=${id}`);
  };

  GetAssignee = () => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/Audit/get-assignee`);
  };

  CreateAuditDetail = (request: FormData) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/Audit/create-audit-detail-daily`,
      request,
    );
  };

  GetAuditDetail = (request: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/Audit/get-audit-detail`,
      request,
    );
  };

  GetLocation = () => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/Audit/get-location`);
  };

  GetAuditDetailById = (id: number) => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/Audit/get-auditdetail-by-id?id=${id}`,
    );
  };

  AddImageAfterToAuditDetail = (request: FormData) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/Audit/add-image-after`,
      request,
    );
  };

  GetRole = () => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/User/get-role`);
  };

  GetPhongBan = () => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/User/get-phongban`);
  };

  UpdateUser = (req: UpdateUserRequest) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/update-user`, req);
  };

  GetAuditDetailOwner = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/Audit/get-audit-owner`, req);
  };

  PhanCong = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/Audit/phancong`, req);
  };

  GetCtpatCriteria = () => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/Audit/get-ctpat-criteria`);
  };

  GetleaveType = () => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/LeaveRequest/get-leavetype`);
  };

  RegisLeave = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/LeaveRequest/create`, req);
  };

  GetLeaveItem = (code: string) => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/LeaveRequest/get-leave-by-code?code=${code}`,
    );
  };

  PhatHanhDon = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/phat-hanh-don`,
      req,
    );
  };

  GetpendingAsignee = (codeuser: string) => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/LeaveRequest/get-assigne-pending?codeuser=${codeuser}`,
    );
  };

  GetDsLeavePaging = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/get-ds-leaves`,
      req,
    );
  };

  GetPendingCurrentStep = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/get-pending-currentstep`,
      req,
    );
  };

  XacNhanDon = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/xac-nhan-don`,
      req,
    );
  };

  RejectLeave = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/reject-leave`,
      req,
    );
  };

  ManagerRejectLeave = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/manager-reject-leave`,
      req,
    );
  };

  ApproveLeave = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/approve-leave`,
      req,
    );
  };

  ReportLeaveDashboard = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/report-leave`,
      req,
    );
  };

  GetInfoLeaveUser = (code: string) => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/LeaveRequest/get-infor-leave-user?code=${code}`,
    );
  };

  RegisAccount = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/add-user`, req);
  };

  ChangePassword = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/change-password`, req);
  };

  ChangePasswordByAdmin = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/User/change-password-by-admin`,
      req,
    );
  };

  GetCountMenuTiepNhan = () => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/LeaveRequest/get-count-menu-tiep-nhan`,
    );
  };

  GetListTiepNhan = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/get-list-tiep-nhan`,
      req,
    );
  };

  TiepNhanDon = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/tiep-nhan-don`,
      req,
    );
  };

  GetmanagerDirect = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/get-manager-direct`, req);
  };

  GetAssigneDepart = (codeuser: string) => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/LeaveRequest/get-assignee-depart?codeuser=${codeuser}`,
    );
  };

  ExportReportLeave(req: any) {
    return this.httpClient.post(
      `${environment.api_domain}/api/LeaveRequest/export-report-leave`,
      req,
      {
        responseType: 'blob',
      },
    );
  }

  ExportDocLeaveRequets(codeleave: string) {
    return this.httpClient.get(
      `${environment.api_domain}/api/LeaveRequest/export-word/${codeleave}`,
      {
        responseType: 'blob',
      },
    );
  }

  CancleLeaveRequest = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/LeaveRequest/cancle-leaver-request`,
      req,
    );
  };

  SearchDuLieuChamCong = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/get-paging-attendance-logs`, req);
  };

  SyncChamCong = () => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/User/sync-attendance-logs`);
  };

  GetpagingRegisForLunch = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/User/get-paging-RegisForLunch`,
      req,
    );
  };

  RegisForLunch = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/regis-for-lunch`, req);
  };

  GetDsDiemDanhAnTrua = (req: any) => {
    return this.httpClient.post<any>(
      `${environment.api_domain}/api/User/get-paging-ds-diem-danh-an-trua`,
      req,
    );
  };

  importListLunch(formData: FormData) {
    return this.httpClient.post(`${environment.api_domain}/api/User/import-data-lunch`, formData);
  }

  GetDetailRegisForLunchById = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/get-regis-detail-by-id`, req);
  }

  XacNhanAnTrua = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/xac-nhan-an-trua`, req);
  }

  getDataCountDiemDanhAnTrua = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/User/get-data-count-regis-lunch`, req);
  }

  AddDocumentCtpat = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/Audit/add-document-ctpat`, req);
  }

  SearchDocumentCtpat = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/Audit/search-document`, req);
  }

  UpdateDocument = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/Audit/update-document`, req);
  }

  DeleteDocument = (id: number) => {
    return this.httpClient.delete<any>(`${environment.api_domain}/api/Audit/delete-document?id=${id}`);
  }

  DowloadDocument = (pathDocument: string) => {
    return this.httpClient.get(
      `${environment.api_domain}/api/Audit/download-document?pathDocument=${encodeURIComponent(pathDocument)}`,
      {
        responseType: 'blob'
      }
    );
  }

  GetThongKeChamCong = () => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/User/get-thong-ke-cham-cong`,
    );
  }

  GetNotification = (codeuser: string) => {
    return this.httpClient.get<any>(
      `${environment.api_domain}/api/LeaveRequest/get-notification?codeuser=${codeuser}`,
    );
  }

  MarkRead = (req: any) => {
    return this.httpClient.post<any>(`${environment.api_domain}/api/LeaveRequest/mark-read`, req);
  }
  GetDsNotification = (codeuser: string) => {
    return this.httpClient.get<any>(`${environment.api_domain}/api/LeaveRequest/get-ds-notification?codeuser=${codeuser}`);
  }

  MarkNotificationRead=(id: number)=>{
    return this.httpClient.get<any>(`${environment.api_domain}/api/LeaveRequest/mark-notification-reader?id=${id}`);
  }

  GetDepartment=()=>{
    return this.httpClient.get<any>(`${environment.api_domain}/api/Category/get-all-department`);
  }

  CreateDepartment=(req:any)=>{
    return this.httpClient.post<any>(`${environment.api_domain}/api/Category/create-department`, req);
  }

  EditDepartment=(req:any)=>{
    return this.httpClient.post<any>(`${environment.api_domain}/api/Category/edit-department`, req);
  }

  DeleteDepartment=(id:number)=>{
    return this.httpClient.delete<any>(`${environment.api_domain}/api/Category/delete-department?id=${id}`);
  }
}
