import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';
import { MatIconModule } from '@angular/material/icon';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatSnackBarModule } from '@angular/material/snack-bar';

let array = [CommonModule, MatCardModule, MatIconModule, MatButtonModule, MatCheckboxModule, MatDialogModule, MatSnackBarModule]

@NgModule({
  imports: [...array],
  exports: [...array]
})
export class MatetialModuleModule { }
