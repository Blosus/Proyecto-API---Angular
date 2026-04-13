import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

interface Alumno {
  id: number;
  nombre: string;
  apellido: string;
  matricula: string;
  carrera: string;
  cuatrimestre: string;
  correo: string;
}

@Component({
  selector: 'app-alumnos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './alumnos.html',
  styleUrls: ['./alumnos.scss']
})
export class Alumnos implements OnInit {
  alumno: Alumno = this.alumnoVacio();
  alumnoEdicion: Alumno = this.alumnoVacio();
  alumnos: Alumno[] = [];
  modalEdicionVisible = false;

  constructor(private http: HttpClient, private router: Router) {}

  ngOnInit(): void {
    this.cargarAlumnos();
  }

  cargarAlumnos(): void {
    this.http.get<Alumno[]>('http://localhost:3000/api/alumnos').subscribe({
      next: (data) => this.alumnos = data,
      error: (err) => console.error('Error:', err)
    });
  }

  guardar(): void {
    this.http.post<Alumno>('http://localhost:3000/api/alumnos', {
      ...this.alumno,
      cuatrimestre: parseInt(this.alumno.cuatrimestre)
    }).subscribe({
      next: () => { this.cargarAlumnos(); this.limpiar(); },
      error: (err) => console.error(err)
    });
  }

  editar(a: Alumno): void {
    this.alumnoEdicion = { ...a };
    this.modalEdicionVisible = true;
  }

  actualizar(): void {
    this.http.put(`http://localhost:3000/api/alumnos/${this.alumnoEdicion.id}`, {
      ...this.alumnoEdicion,
      cuatrimestre: parseInt(this.alumnoEdicion.cuatrimestre)
    }).subscribe({
      next: () => { this.cargarAlumnos(); this.cerrarModalEdicion(); },
      error: (err) => console.error(err)
    });
  }

  eliminar(id: number): void {
    if(confirm('¿Eliminar?')) {
      this.http.delete(`http://localhost:3000/api/alumnos/${id}`).subscribe(() => this.cargarAlumnos());
    }
  }

  // REDIRECCIÓN A PESTAÑA IA
  verIA(a: Alumno): void {
    this.router.navigate(['/resumen-ia'], { state: { alumno: a } });
  }

  limpiar(): void { this.alumno = this.alumnoVacio(); }

  cerrarModalEdicion(): void {
    this.modalEdicionVisible = false;
    this.alumnoEdicion = this.alumnoVacio();
  }

  private alumnoVacio(): Alumno {
    return { id: 0, nombre: '', apellido: '', matricula: '', carrera: '', cuatrimestre: '', correo: '' };
  }
}