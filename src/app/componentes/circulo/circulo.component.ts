import { NgIf, DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { IonCard, IonImg, IonInput, IonButton } from "@ionic/angular";

import { Circulo } from '../../modelos/figurasGeometricas';


@Component({
  selector: 'app-circulo',
  templateUrl: './circulo.component.html',
  styleUrls: ['./circulo.component.scss'],
  imports: [IonButton, IonImg, IonCard, IonInput, NgIf, DecimalPipe],
})

export class CirculoComponent {
  constructor() {}

  radioCirculo: number|null = null;
  perimetroCirculo: number|null = null; 


  guardarValorCirculo(event: CustomEvent): void {
    //COMPRUEBA SI ES NULO O SINO ASIGNA UN NÚMERO
    if(event.detail.value === '') {
      this.radioCirculo= null;
      return;
    }

    this.radioCirculo = Number(event.detail.value);
  }

  mostrarValorCirculo(): void {
    //COMPRUEBA SI EL RADIO ESTÁ VACÍO. SI NO ESTÁ VACÍO CREA EL OBJETO
    if(this.radioCirculo === null) {
      return;
    }

    const circulo = new Circulo(this.radioCirculo);
    this.perimetroCirculo = circulo.calcularPerimetro();
  }
}
