import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-matdilogbox',
  templateUrl: './matdilogbox.component.html',
  styleUrls: ['./matdilogbox.component.scss'],

})
export class MatdilogboxComponent implements OnInit {

  msgString !:string;
  constructor(
    private _matref : MatDialogRef<MatdilogboxComponent>,
    @Inject(MAT_DIALOG_DATA) msg :string
  ) {
    this.msgString = msg
   }

  ngOnInit(): void {
  }

  onClick(confirm : boolean){
    this._matref.close(confirm)
  }

}
