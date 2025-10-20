import { Component } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterModule } from "@angular/router";
import { MemberOfProject } from "../../../shared/models/member.model";
import { EmployeeService } from "../../../service/employee.service";
import { forkJoin } from "rxjs";
import dayjs from "dayjs";
import Swal from "sweetalert2";
import { Router } from "@angular/router";
import { Training } from "../../../shared/models/operation-training.model";
import { OperationTrainingService } from "../../../service/operation-training.service";

@Component({
  selector: "app-edit-detail-ot",
  imports: [RouterModule, FormsModule],
  templateUrl: "./edit-detail-ot.component.html",
  styleUrl: "./edit-detail-ot.component.css",
})
export class EditDetailOtComponent {
  PJName = "";
  PjID = "";
  isLoading: boolean = false;
  memberData: MemberOfProject[] = [];
  PMName = "";
  Role = "";
  isEdit = false;
  training: Training = {} as Training;

  constructor(
    private employeeService: EmployeeService,
    private router: Router,
    private operationTraining: OperationTrainingService
  ) {}

  ngOnInit() {
    this.isLoading = true;
    const PJName = localStorage.getItem("projectName");
    const PjID = localStorage.getItem("projectID");

    if (PJName) {
      this.PJName = PJName;
    }
    if (PjID) {
      this.PjID = PjID;
    }
    forkJoin({
      trainingInfo: this.operationTraining.getTrainingInfo(this.PjID),
      memberData: this.employeeService.getMemberOfPj(this.PjID),
    }).subscribe({
      next: ({ trainingInfo, memberData }) => {
        if (trainingInfo) {
          this.training = trainingInfo;
          this.training.meeting_date = dayjs(this.training.meeting_date).format(
            "YYYY-MM-DD"
          );
          this.isEdit = true;
        }
        this.memberData = memberData;

        const poMember = this.memberData.find(
          (member) => member.position === "PO"
        );
        if (poMember) {
          this.PMName = poMember.firstname + " " + poMember.lastname;
          this.Role = poMember.role;
        }

        setTimeout(() => {
          this.isLoading = false;
        }, 1000); // 2000 มิลลิวินาที = 2 วินาที
      },
    });
  }

  sendEditDetail() {
    this.training.project_id = this.PjID;
    if (!this.training.meeting_date || !this.training.meeting_time) {
      Swal.fire({
        icon: "warning",
        text: "กรุณากรอกวันที่และเวลา",
        showConfirmButton: false,
        timer: 2500,
      });
    } else if (
      this.training.is_onsite &&
      !this.training.is_room1 &&
      !this.training.is_room2 &&
      !this.training.is_room3 &&
      !this.training.is_room4 &&
      !this.training.is_other
    ) {
      Swal.fire({
        icon: "warning",
        text: "กรุณาเลือกสถานที่",
        showConfirmButton: false,
        timer: 2500,
      });
    } else if (!this.training.is_onsite && !this.training.is_online) {
      Swal.fire({
        icon: "warning",
        text: "กรุณาเลือรูปแบบการประชุม Training",
        showConfirmButton: false,
        timer: 2500,
      });
    } else if (this.training.is_online && !this.training.ms_link) {
      Swal.fire({
        icon: "warning",
        text: "กรุณาใส่ Link MS Teams",
        showConfirmButton: false,
        timer: 2500,
      });
    } else {
      this.isLoading = true;
      this.operationTraining.sendEditDetailOT(this.training).subscribe({
        next: (re) => {
          Swal.fire({
            icon: "success",
            text: "เปลี่ยนแปลงการประชุม Training เสร็จสิ้น",
            showConfirmButton: false,
            timer: 1500,
          });

          this.router.navigate([
            `/dashboard/projects/${this.PjID}/summary/operation-training`,
          ]);
        },
      });
    }
  }
}
