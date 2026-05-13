import { Component, OnInit } from '@angular/core';
import { IStd } from '../../modals/student';
import { SnakbarserviceService } from '../../Services/snakbarservice.service';

@Component({
  selector: 'app-student-dashboard-comp',
  templateUrl: './student-dashboard-comp.component.html',
  styleUrls: ['./student-dashboard-comp.component.scss']
})
export class StudentDashboardCompComponent implements OnInit {

  geteditObj !: IStd;
  constructor(
    private _snakbarservice : SnakbarserviceService
  ) { }
  SArray !: Array<IStd>
  ngOnInit(): void {
    if (localStorage.getItem('stdArray')) {
      this.SArray = JSON.parse(localStorage.getItem('stdArray') || '[]');
    }
    else {
      this.SArray = [];
    }
  }

  getcheckedObj(obj:IStd){
    let getindex = this.SArray.findIndex((ele) => ele.id === obj.id);
    this.SArray[getindex].isConfirmed = obj.isConfirmed;
    console.log(this.SArray)
    localStorage.setItem('stdArray', JSON.stringify(this.SArray))
  }

  GetNewobj(obj:IStd){
    this.SArray.push(obj)
    localStorage.setItem('stdArray', JSON.stringify(this.SArray))

    this._snakbarservice.OpenMatSnakbar(`The Student ${obj.fname} ${obj.lname} is Added Successfully!!!`)
  }

  getConfirmation(id : string){
    let getindex = this.SArray.findIndex((ele) => ele.id === id)
    let item = this.SArray.splice(getindex, 1)
    localStorage.setItem('stdArray', JSON.stringify(this.SArray))

    this._snakbarservice.OpenMatSnakbar(`The Student ${item[0].fname} ${item[0].lname} is Removed Successfully!!!`)
  }

  getEditobj(editobj:IStd){
    this.geteditObj = editobj
  }

  GetupdatedObj(obj:IStd){





    
    let getindex = this.SArray.findIndex((ele) => ele.id === obj.id)
    this.SArray[getindex] = obj
    localStorage.setItem('stdArray', JSON.stringify(this.SArray))

    this._snakbarservice.OpenMatSnakbar(`The Student ${obj.fname} ${obj.lname} is Updated Successfully!!!`)
  }

}
