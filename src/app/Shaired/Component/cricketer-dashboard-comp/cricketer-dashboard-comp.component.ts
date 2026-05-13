import { Component, OnInit } from '@angular/core';
import { Icri } from '../../modals/cricketer';
import { cricketers } from '../../Consts/cricter';
import { SnakbarserviceService } from '../../Services/snakbarservice.service';

@Component({
  selector: 'app-cricketer-dashboard-comp',
  templateUrl: './cricketer-dashboard-comp.component.html',
  styleUrls: ['./cricketer-dashboard-comp.component.scss']
})
export class CricketerDashboardCompComponent implements OnInit {

  constructor(
    private _snakbar : SnakbarserviceService
  ) { }

  criArray !: Array<Icri>
  editObj !:Icri

  ngOnInit(): void {
    this.criArray = cricketers
  }

  Addplayer(newobj : Icri){
    this.criArray.push(newobj)

    this._snakbar.OpenMatSnakbar(`The Player ${newobj.fullName} is Added successfully!!!`)
  }

  getremoveId(id :string){
    let getindex = this.criArray.findIndex((ele) => ele.id === id)
    let player = this.criArray.splice(getindex, 1)

    this._snakbar.OpenMatSnakbar(`The Player ${player[0].fullName} is Removed Successfully!!!`)
  }

  getEditObj(editobj: Icri){
    this.editObj = editobj
  }

  GetUpdatedObj(updated_obj :Icri){
    let getindex = this.criArray.findIndex((ele) => ele.id === updated_obj.id)
    console.log(getindex);
    
    this.criArray[getindex] = updated_obj

    this._snakbar.OpenMatSnakbar(`The Player ${updated_obj.fullName} is Updated Successfully!!!`)
  }

}
