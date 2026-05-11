import { Injectable } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';

@Injectable({
  providedIn: 'root'
})
export class SnakbarserviceService {

  constructor(
    private _snakbar: MatSnackBar
  ) { }

  OpenMatSnakbar(msg: string) {
    this._snakbar.open(msg, 'close', {
      horizontalPosition: 'left',
      verticalPosition: 'top',
      duration: 3000
    })
  }
}
