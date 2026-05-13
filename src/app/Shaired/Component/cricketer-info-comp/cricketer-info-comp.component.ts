import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Icri } from '../../modals/cricketer';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { MatdilogboxComponent } from '../matdilogbox/matdilogbox.component';

@Component({
  selector: 'app-cricketer-info-comp',
  templateUrl: './cricketer-info-comp.component.html',
  styleUrls: ['./cricketer-info-comp.component.scss']
})
export class CricketerInfoCompComponent implements OnInit {

  constructor(
    private _matdilog : MatDialog
  ) { }
  @Input() array !: Array<Icri>
  @Output() emitremoveid : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitEditobj : EventEmitter<Icri> = new EventEmitter<Icri>()
  ngOnInit(): void {
  }

  trackbyfun(index : number, item : Icri){
    return item.id
  }

  onRemove(id:string){
    let getconfirm = this._matdilog.open(MatdilogboxComponent,{
      width:'450px',
      disableClose : true,
      data:`Are you sure, do you want to remove this Player with id ${id}`
    })

    getconfirm.afterClosed().subscribe(res => {
      if(res === true){
        this.emitremoveid.emit(id)
      }
    })
  }


  onEdit(editobj : Icri){
    this.emitEditobj.emit(editobj)
  }

}
