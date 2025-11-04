import { Component, signal, ViewChild } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from "./header/header";
import { Grid } from "./grid/grid";
import { ModifPopup } from "./modif-popup/modif-popup";
import { ApiService } from '../api/api.service';

export interface Expression {
  id: number,
  author: string,
  text: string,
  info: string
}

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  imports: [Header, Grid, ModifPopup],
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('wisnochkomt-angular');
  protected expressions: Expression[] = [];
  protected readonly FAKE_EXPRESSIONS: Expression[]  = [
    //  { id: 1, author: "robert", text: "hopla"},
    //  { id: 2, author: "Irene", text: "geis"},
    ]
  constructor(private apiService: ApiService) {}
  ngOnInit(): void {
    console.log("coucou");
    this.apiService.getExpressions().subscribe({
      next: (data) => { this.expressions = data.expressions },
      error: (error) => { console.log("error = ", error) },
      complete: () => { console.log("finally")}
    });
  }
  @ViewChild(ModifPopup) modifPopup! : ModifPopup;
  onItemSelected= (id: number) => {
    console.log("selected id", id)
    const expressionToModify = this.expressions.find(expression => expression.id === id);
    console.log("expressionToModify", expressionToModify)
    this.modifPopup.display(expressionToModify)
  }
    createExpression = () => {
    this.modifPopup.display()
  }
}
