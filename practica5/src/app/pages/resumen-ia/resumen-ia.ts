import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-resumen-ia',
  standalone: true,
  templateUrl: './resumen-ia.html',
  styleUrls: ['./resumen-ia.scss'],
})
export class ResumenIA implements OnInit {

  alumno: any;
  resumenIA = '';
  cargandoIA = false;

  constructor(
    private http: HttpClient,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    const state = history.state;

    if (state && state.alumno) {
      this.alumno = state.alumno;
      console.log('Alumno recibido:', this.alumno);
    } else {
      console.warn('No se recibió alumno');
    }
  }

  generarResumen(): void {
    if (this.cargandoIA) return;

    this.cargandoIA = true;
    this.resumenIA = '';

    const body = {
      model: 'llama-3.1-8b-instant',
      messages: [
        { 
          role: 'system', 
          content: 'Eres un asistente académico profesional. Redacta de forma clara, formal y concisa.' 
        },
        { 
          role: 'user', 
          content: `
          Genera un resumen académico y profesional del siguiente alumno utilizando ÚNICAMENTE los datos proporcionados.

          NO uses placeholders como [NOMBRE], [CARRERA], etc.

          Datos del alumno:
          Nombre: ${this.alumno?.nombre} ${this.alumno?.apellido}
          Matrícula: ${this.alumno?.matricula}
          Carrera: ${this.alumno?.carrera}
          Cuatrimestre: ${this.alumno?.cuatrimestre}
          Correo: ${this.alumno?.correo}

          El resumen debe ser en un solo párrafo, claro y profesional.
          `
        }
      ],
      max_tokens: 150
    };

    this.http.post<any>('https://api.groq.com/openai/v1/chat/completions', body, {
      headers: { 'Authorization': `Bearer ${environment.groqApiKey}` }
    }).subscribe({
      next: (res: any) => {
        const content =
          res?.choices?.[0]?.message?.content ||
          res?.choices?.[0]?.text ||
          '';

        console.log('Contenido:', content);

        if (!content || content.trim() === '') {
          this.resumenIA = 'No se pudo generar el resumen.';
          this.cargandoIA = false;
          this.cdr.detectChanges();
          return;
        }

        this.resumenIA = content;
        this.cargandoIA = false;

        this.cdr.detectChanges(); // 🔥 fuerza actualización
      },
      error: (err) => {
        console.error('ERROR:', err);
        this.resumenIA = 'Error de conexión.';
        this.cargandoIA = false;
        this.cdr.detectChanges();
      }
    });
  }

  regresar(): void {
    window.history.back();
  }
}