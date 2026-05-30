import { Component, EventEmitter, Input, OnChanges, OnInit, Output, SimpleChanges, ViewChild } from '@angular/core';
import { NgForm } from '@angular/forms';
import { Icard } from '../../mode/card';

@Component({
  selector: 'app-card-form',
  templateUrl: './card-form.component.html',
  styleUrls: ['./card-form.component.scss']
})
export class CardFormComponent implements OnInit,OnChanges {

  isineditbode:boolean=false
  @ViewChild('cardform') cardform!:NgForm
  @Input() getedit!:Icard
  @Output() eventadd : EventEmitter<Icard> = new EventEmitter<Icard>()
  @Output() eventupdate : EventEmitter<Icard> = new EventEmitter<Icard>()

  constructor() { }
  ngOnChanges(changes: SimpleChanges): void {
    if(changes['getedit'].currentValue){
      this.cardform.form.patchValue(this.getedit)
      this.isineditbode=true
    }
  }

  ngOnInit(): void {
  }

  onsubmit(){
if(this.cardform.valid){
  let cardobj:Icard={
    ...this.cardform.value,
    id:Date.now().toString()
  }
this.eventadd.emit(cardobj)
}
  }

  update(){
    if(this.cardform.valid){
      let updateobj:Icard={
        ...this.cardform.value,
        id:this.getedit.id
      }
      this.eventupdate.emit(updateobj)
      this.cardform.reset()
      this.isineditbode=false
    }
  }

}
