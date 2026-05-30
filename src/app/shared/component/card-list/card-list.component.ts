import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { Icard } from '../../mode/card';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetconfirmationComponent } from '../getconfirmation/getconfirmation.component';

@Component({
  selector: 'app-card-list',
  templateUrl: './card-list.component.html',
  styleUrls: ['./card-list.component.scss']
})
export class CardListComponent implements OnInit {

  @Input() getarray!:Array<Icard>
  @Output() emitremove : EventEmitter<string> = new EventEmitter<string>()
  @Output() emitedit : EventEmitter<Icard> = new EventEmitter<Icard>()

  constructor(private _matdilig:MatDialog) { }

  ngOnInit(): void {
  }

  onremove(id:string){
let configc = new MatDialogConfig()
configc.width='400px',
configc.data = `Are You Sure Remove Data`,
configc.disableClose=true
 let matdilog = this._matdilig.open(GetconfirmationComponent,configc)
 matdilog.afterClosed().subscribe(isconfirm=>{
  if(isconfirm){
this.emitremove.emit(id)

  }
 })
  }

  onedit(card:Icard){
this.emitedit.emit(card)
  }

}
