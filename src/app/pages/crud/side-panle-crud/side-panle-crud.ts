import { NgClass } from '@angular/common';
import { Component, signal, WritableSignal } from '@angular/core';

@Component({
  selector: 'app-side-panle-crud',
  imports: [NgClass],
  templateUrl: './side-panle-crud.html',
  styleUrl: './side-panle-crud.css',
})
export class SidePanleCrud {

  isSidePanelOpen: WritableSignal<boolean> = signal<boolean>(false);

  currentView = signal< string>('List')

  openSidePanel() {
    this.isSidePanelOpen.set(true)
  }

  closeSidePanel() {
    debugger;
    this.isSidePanelOpen.set(false);
  }

  toggleView() {
    this.currentView.set(this.currentView() == 'List'?'Form':'List')
  }


}
