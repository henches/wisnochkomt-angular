import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Expression } from '../app';

@Component({
  selector: 'app-modif-popup',
  imports: [FormsModule],
  templateUrl: './modif-popup.html',
  styleUrl: './modif-popup.css',
})
export class ModifPopup {
  expression: Expression = {
    id: -1,
    text: '',
    author: '',
    info: ''
  };
  isVisible = false;
  display = (expressionToModify?: Expression) => {
    if (expressionToModify) 
      this.expression = {...expressionToModify};
    this.isVisible = true;
    console.log("this : ", this);
  }
  hide = () => this.isVisible = false;
  onSubmit = () => {
    console.log('Formulaire soumis :', this.expression);
    this.hide();
  }
}
