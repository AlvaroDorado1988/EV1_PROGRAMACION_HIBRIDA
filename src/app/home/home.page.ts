import { NgIf } from '@angular/common';
import { Component } from '@angular/core';
import { IonHeader, IonToolbar, IonTitle, IonContent, IonSelect, IonSelectOption} from '@ionic/angular';

import { CirculoComponent } from '../componentes/circulo/circulo.component';
import { TrianguloComponent } from '../componentes/triangulo/triangulo.component';

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  imports: [IonHeader, IonToolbar, IonTitle, IonContent, IonSelect, IonSelectOption, CirculoComponent, NgIf, TrianguloComponent],
})

export class HomePage {
  constructor() {}

  figuraSeleccionada: string = ''  

  seleccionarFigura(event: CustomEvent): void {
    this.figuraSeleccionada = event.detail.value
  }

  opcionesMenu = {
    cssClass: 'selectorFiguras'
  }
}
