import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { Icri } from '../../modals/cricketer';
import { UuidService } from '../../Services/uuid.service';

@Component({
  selector: 'app-cricketer-form-comp',
  templateUrl: './cricketer-form-comp.component.html',
  styleUrls: ['./cricketer-form-comp.component.scss']
})
export class CricketerFormCompComponent implements OnInit, OnChanges {

  isineditmode: boolean = false;

  @ViewChild('fullName') fullName!: ElementRef
  @ViewChild('age') age!: ElementRef
  @ViewChild('country') country!: ElementRef
  @ViewChild('role') role!: ElementRef
  @ViewChild('team') team!: ElementRef
  @ViewChild('matches') matches!: ElementRef
  @ViewChild('runs') runs!: ElementRef
  @ViewChild('image') image!: ElementRef

  @Output() emitnewobj: EventEmitter<Icri> = new EventEmitter<Icri>()
  @Output() emitupdatedobj: EventEmitter<Icri> = new EventEmitter<Icri>()
  @Input() getEditObj!: Icri

  constructor(
    private _uuid: UuidService
  ) { }

  ngOnChanges(changes: SimpleChanges): void {
    if (changes['getEditObj'].currentValue) {
      this.isineditmode = true

      this.fullName.nativeElement.value = this.getEditObj.fullName
      this.age.nativeElement.value = this.getEditObj.age
      this.country.nativeElement.value = this.getEditObj.country
      this.role.nativeElement.value = this.getEditObj.role
      this.team.nativeElement.value = this.getEditObj.team
      this.matches.nativeElement.value = this.getEditObj.matches
      this.runs.nativeElement.value = this.getEditObj.runs
      this.image.nativeElement.value = this.getEditObj.image
    }
  }

  ngOnInit(): void {
  }

  onAddstd() {
    if (
      this.fullName.nativeElement.value &&
      this.age.nativeElement.value &&
      this.country.nativeElement.value &&
      this.role.nativeElement.value &&
      this.team.nativeElement.value &&
      this.matches.nativeElement.value &&
      this.runs.nativeElement.value &&
      this.image.nativeElement.value
    ) {

      let newobj: Icri = {
        id: this._uuid.UUID(),
        fullName: this.fullName.nativeElement.value,
        age: this.age.nativeElement.value,
        country: this.country.nativeElement.value,
        role: this.role.nativeElement.value,
        team: this.team.nativeElement.value,
        matches: this.matches.nativeElement.value,
        runs: this.runs.nativeElement.value,
        image: this.image.nativeElement.value
      }

      this.emitnewobj.emit(newobj)

      this.fullName.nativeElement.value = ''
      this.age.nativeElement.value = ''
      this.country.nativeElement.value = ''
      this.role.nativeElement.value = ''
      this.team.nativeElement.value = ''
      this.matches.nativeElement.value = ''
      this.runs.nativeElement.value = ''
      this.image.nativeElement.value = ''

    }
  }

  onUpdatestd(){
     if (
      this.fullName.nativeElement.value &&
      this.age.nativeElement.value &&
      this.country.nativeElement.value &&
      this.role.nativeElement.value &&
      this.team.nativeElement.value &&
      this.matches.nativeElement.value &&
      this.runs.nativeElement.value &&
      this.image.nativeElement.value
    ) {

      let Updated_obj: Icri = {
        id: this.getEditObj.id,
        fullName: this.fullName.nativeElement.value,
        age: this.age.nativeElement.value,
        country: this.country.nativeElement.value,
        role: this.role.nativeElement.value,
        team: this.team.nativeElement.value,
        matches: this.matches.nativeElement.value,
        runs: this.runs.nativeElement.value,
        image: this.image.nativeElement.value
      }

      //emit
      this.emitupdatedobj.emit(Updated_obj)

      this.fullName.nativeElement.value = ''
      this.age.nativeElement.value = ''
      this.country.nativeElement.value = ''
      this.role.nativeElement.value = ''
      this.team.nativeElement.value = ''
      this.matches.nativeElement.value = ''
      this.runs.nativeElement.value = ''
      this.image.nativeElement.value = ''

      this.isineditmode = false;
    }
  }
}
