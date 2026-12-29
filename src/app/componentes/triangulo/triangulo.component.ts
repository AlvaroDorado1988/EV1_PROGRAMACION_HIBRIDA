import { NgIf, DecimalPipe } from '@angular/common';
import { Component } from '@angular/core';
import { IonCard, IonImg, IonInput, IonButton } from "@ionic/angular";

import { TrianguloEscaleno } from '../../modelos/figurasGeometricas';

@Component({
  selector: 'app-triangulo',
  templateUrl: './triangulo.component.html',
  styleUrls: ['./triangulo.component.scss'],
  imports: [IonImg, IonCard, IonInput, IonButton, NgIf, DecimalPipe],
})



export class TrianguloComponent {
  constructor() {}

  ladoA: number|null = null; 
  ladoB: number|null = null; 
  ladoC: number|null = null; 
  perimetroTriangulo: number|null = null; 


  guardarLadoA(event: CustomEvent): void {
    if(event.detail.value == ''){
      this.ladoA = null;
      return;
    }
    this.ladoA = Number(event.detail.value);
  }

  guardarLadoB(event: CustomEvent): void {
    if(event.detail.value == ''){
      this.ladoB = null;
      return;
    }
    this.ladoB = Number(event.detail.value);
  }

  guardarLadoC(event: CustomEvent): void {
    if(event.detail.value == '') {
      this.ladoC = null;
      return;
    }
    this.ladoC = Number(event.detail.value);
  }

  mostrarValorTriangulo(): void {
    if(this.ladoA === null || this.ladoB === null || this.ladoC === null) {
      this.perimetroTriangulo = null;
      return;
    }

    const trianguloEscaleno = new TrianguloEscaleno(this.ladoA, this.ladoB, this.ladoC)
    this.perimetroTriangulo = trianguloEscaleno.calcularPerimetro()
  }

}
