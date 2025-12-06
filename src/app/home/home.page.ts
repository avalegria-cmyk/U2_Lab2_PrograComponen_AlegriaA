import { Component, OnInit, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { FormsModule } from '@angular/forms';

interface Estudiante {
  nombre: string;
  carrera: string;
  nivel: string;
  fecha: Date;
}

@Component({
  selector: 'app-home',
  templateUrl: 'home.page.html',
  styleUrls: ['home.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule],
  schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class HomePage implements OnInit {

  nombre = '';
  carrera = '';
  nivel = '';

  niveles: string[] = [
    '1er Nivel', '2do Nivel', '3er Nivel', '4to Nivel',
    '5to Nivel', '6to Nivel', '7mo Nivel', '8vo Nivel'
  ];

  estudiantes: Estudiante[] = [];

  ngOnInit() {
    this.crearCustomElement();
    this.estudiantes = [
      { nombre: 'Juan Pérez', carrera: 'Ingeniería en TI', nivel: '6to Nivel', fecha: new Date() },
      { nombre: 'María García', carrera: 'Ingeniería en TI', nivel: '6to Nivel', fecha: new Date() }
    ];
  }

  agregarEstudiante() {
    if (!this.nombre || !this.carrera || !this.nivel) {
      alert('Por favor, complete todos los campos');
      return;
    }

    this.estudiantes.push({
      nombre: this.nombre,
      carrera: this.carrera,
      nivel: this.nivel,
      fecha: new Date()
    });

    this.nombre = '';
    this.carrera = '';
    this.nivel = '';
  }

  eliminarEstudiante(i: number) {
    this.estudiantes.splice(i, 1);
  }

  // CUSTOM ELEMENT
  crearCustomElement() {
    class TarjetaEstudiante extends HTMLElement {
      constructor() {
        super();

        const shadow = this.attachShadow({ mode: 'open' });

        const template = document.createElement('template');
        template.innerHTML = `
          <style>
            .tarjeta {
              border: 1px solid #ccc;
              border-radius: 8px;
              padding: 16px;
              margin: 8px 0;
              box-shadow: 2px 2px 12px rgba(0,0,0,0.1);
              font-family: Arial, sans-serif;
            }
            .nombre {
              font-size: 1.5em;
              margin-bottom: 8px;
            }
            .info {
              margin: 4px 0;
            }
            .fecha
          </style>

          <div class="tarjeta">
            <div class="nombre"><slot name="nombre"></slot></div>
            <div class="info"><strong>Carrera:</strong> <slot name="carrera"></slot></div>
            <div class="info"><strong>Nivel:</strong> <slot name="nivel"></slot></div>
            <div class="fecha"><slot name="fecha"></slot></div>
          </div>
        `;

        shadow.appendChild(template.content.cloneNode(true));
      }
    }

    if (!customElements.get('tarjeta-estudiante')) {
      customElements.define('tarjeta-estudiante', TarjetaEstudiante);
    }
  }
}
