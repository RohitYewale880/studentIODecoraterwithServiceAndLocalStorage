import { Component, ElementRef, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { IStd } from '../../modals/student';
import { UuidService } from '../../Services/uuid.service';

@Component({
  selector: 'app-student-form-comp',
  templateUrl: './student-form-comp.component.html',
  styleUrls: ['./student-form-comp.component.scss']
})
export class StudentFormCompComponent implements OnInit, OnChanges{

  @ViewChild('fname') fname !: ElementRef;
  @ViewChild('lname') lname !: ElementRef;
  @ViewChild('email') email !: ElementRef;
  @ViewChild('contact') contact !: ElementRef;
  @ViewChild('iscomplete') iscomplete !: ElementRef;

  @Output() emitAddstd: EventEmitter<IStd> = new EventEmitter<IStd>();
  @Output() emitupdatestd : EventEmitter<IStd> =new EventEmitter<IStd>();
  @Input() editstudentobj!: IStd;
  constructor(
    private _uuid: UuidService
  ) { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['editstudentobj'].currentValue){
      this.isineditmode = true;

      this.fname.nativeElement.value = this.editstudentobj.fname;
      this.lname.nativeElement.value = this.editstudentobj.lname;
      this.email.nativeElement.value = this.editstudentobj.email;
      this.contact.nativeElement.value = this.editstudentobj.contact;
      this.iscomplete.nativeElement.value = this.editstudentobj.isConfirmed;
    }
  }
  isineditmode: boolean = false;
  ngOnInit(): void {
  }

  onAddstd() {
    if (this.fname.nativeElement.value &&
      this.lname.nativeElement.value &&
      this.email.nativeElement.value &&
      this.contact.nativeElement.value &&
      this.iscomplete.nativeElement.value
    ) {
      let newobj: IStd = {
        id: this._uuid.UUID(),
        fname: this.fname.nativeElement.value,
        lname: this.lname.nativeElement.value,
        email: this.email.nativeElement.value,
        contact: this.contact.nativeElement.value,
        isConfirmed: this.iscomplete.nativeElement.value === 'true' ? true : false
      }

      this.emitAddstd.emit(newobj)

      this.fname.nativeElement.value = '';
      this.lname.nativeElement.value = '';
      this.email.nativeElement.value = '';
      this.contact.nativeElement.value = '';
      this.iscomplete.nativeElement.value = true;
    }
  }

  onUpdate(){
    if (this.fname.nativeElement.value &&
      this.lname.nativeElement.value &&
      this.email.nativeElement.value &&
      this.contact.nativeElement.value &&
      this.iscomplete.nativeElement.value
    ) {
      let Updateobj: IStd = {
        id: this.editstudentobj.id,
        fname: this.fname.nativeElement.value,
        lname: this.lname.nativeElement.value,
        email: this.email.nativeElement.value,
        contact: this.contact.nativeElement.value,
        isConfirmed: this.iscomplete.nativeElement.value === 'true' ? true : false
      }

      this.emitupdatestd.emit(Updateobj)

      this.fname.nativeElement.value = '';
      this.lname.nativeElement.value = '';
      this.email.nativeElement.value = '';
      this.contact.nativeElement.value = '';
      this.iscomplete.nativeElement.value = true;

      this.isineditmode = false;
    }
  }
}
