import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Expression } from '../app';

@Component({
  selector: 'app-grid',
  imports: [],
  templateUrl: './grid.html',
  styleUrl: './grid.css',
})
export class Grid {
  @Input() wnkList: Expression[] | undefined; // Variable accessible depuis le parent
  @Output() clickedItemId = new EventEmitter<number>(); // Émet l'ID de l'élément cliqué

  onItemClick(id: number) {
    this.clickedItemId.emit(id); // Émet l'ID vers le parent
  }

   ngOnChanges(): void {
    console.log("wnkList = ", this.wnkList );
  }
}
