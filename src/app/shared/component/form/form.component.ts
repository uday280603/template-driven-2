import { Component, OnInit, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-form',
  templateUrl: './form.component.html',
  styleUrls: ['./form.component.scss']
})
export class FormComponent implements OnInit {

  leaveArr = [
  "Sick Leave",
  "Casual Leave",
  "Paid Leave",
  "Earned Leave",
  "Annual Leave",
  "Vacation Leave",
  "Maternity Leave",
  "Paternity Leave",
  "Bereavement Leave",
  "Marriage Leave",
  "Compensatory Off",
  "Loss of Pay",
  "Work From Home",
  "Optional Holiday",
  "Public Holiday",
  "Emergency Leave",
  "Study Leave",
  "Sabbatical Leave"
]


@ViewChild('leaveApplicationForm')leaveApplicationForm !: NgForm
  constructor(private _snackbar : SnackbarService) { }


  onLeaveApplicationForm(){
    console.log(this.leaveApplicationForm)
    this.leaveApplicationForm.reset();
    this._snackbar.openSnackBar(`FORM IS VALID...!!`)

  }

  minDate: string = '';

ngOnInit() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  this.minDate = tomorrow.toISOString().split('T')[0];
}

}
