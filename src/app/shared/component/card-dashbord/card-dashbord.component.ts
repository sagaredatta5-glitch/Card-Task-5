import { Component, Input, OnInit } from '@angular/core';
import { Icard } from '../../mode/card';
import { cardsArr } from '../../const/card';
import { SnackbarService } from '../../service/snackbar.service';

@Component({
  selector: 'app-card-dashbord',
  templateUrl: './card-dashbord.component.html',
  styleUrls: ['./card-dashbord.component.scss']
})
export class CardDashbordComponent implements OnInit {

  geteditobj!:Icard
  cardarray!:Array<Icard>
  constructor(private _snackbar:SnackbarService) { }

  ngOnInit(): void {
    this.cardarray=cardsArr
  }

  onadd(card:Icard){
    this.cardarray.push(card)
    this._snackbar.opensnackbar(`Card Added Sucessfully !!`)
  }

  onremove(cardid:string){
    let getindex = this.cardarray.findIndex(t=>t.id===cardid)
    this.cardarray.splice(getindex,1)
    this._snackbar.opensnackbar(`Card Removed Sucessfully !!`)

  }
  
  onedit(card:Icard){
this.geteditobj=card
  }

  update(ucard:Icard){
    let getindex = this.cardarray.findIndex(t=>t.id===ucard.id)
    this.cardarray[getindex]=ucard
    this._snackbar.opensnackbar(`Card Updated Sucessfully !!`)

  }

}
