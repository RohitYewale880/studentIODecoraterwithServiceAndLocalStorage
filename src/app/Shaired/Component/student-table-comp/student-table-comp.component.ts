import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { IStd } from '../../modals/student';
import { MatDialog } from '@angular/material/dialog';
import { MatdilogboxComponent } from '../matdilogbox/matdilogbox.component';

@Component({
  selector: 'app-student-table-comp',
  templateUrl: './student-table-comp.component.html',
  styleUrls: ['./student-table-comp.component.scss']
})
export class StudentTableCompComponent implements OnInit {

  constructor(
    private _matdilog : MatDialog
  ) { }
  @Input() stdArray! : Array<IStd>
  @Output() emitcheckedObj : EventEmitter<IStd> = new EventEmitter<IStd>()
  @Output() _removeConfirm : EventEmitter<string> = new EventEmitter<string>()
  @Output() _editemiter : EventEmitter<IStd> = new EventEmitter<IStd>()
  ngOnInit(): void {
  }

  trackByfun(index : number, item:IStd){
    return item.id;
  }

  isCheckChange(event:any, std:IStd){
    std.isConfirmed = event.checked;

    this.emitcheckedObj.emit(std)
  }

  onRemove(id : string){
    let getconfirm = this._matdilog.open(MatdilogboxComponent, {
      width:'450px',
      disableClose : true,
      data:`Are you sure, do you want to remoce this todo item with id ${id}`
    })

    getconfirm.afterClosed().subscribe((res) => {
     if(res){
        this._removeConfirm.emit(id)
     }
    })
  }

  onEdit(std : IStd){
    this._editemiter.emit(std)
  }

}
