import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Maestro {
  id: number;
  nombre: string;
  apellido: string;
  grupo: string;
  correo: string;
}

@Component({
  selector: 'app-maestros',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './maestros.html',
  styleUrls: ['./maestros.scss']
})
export class Maestros implements OnInit {

  maestro: Maestro = this.maestroVacio();
  maestroEdicion: Maestro = this.maestroVacio();
  maestros: Maestro[] = [];
  modalEdicionVisible = false;

  private API_URL = 'http://localhost:3000/api/maestros';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarMaestros();
  }

  // 🔹 GET
  cargarMaestros(): void {
    this.http.get<Maestro[]>(this.API_URL).subscribe({
      next: (data) => this.maestros = data,
      error: (err) => console.error(err)
    });
  }

  // 🔹 POST
  guardar(): void {
    this.http.post<Maestro>(this.API_URL, this.maestro).subscribe({
      next: () => {
        this.cargarMaestros();
        this.limpiar();
      },
      error: (err) => console.error(err)
    });
  }

  // 🔹 EDITAR (frontend)
  editar(m: Maestro): void {
    this.maestroEdicion = { ...m };
    this.modalEdicionVisible = true;
  }

  // 🔹 PUT
  actualizar(): void {
    this.http.put(`${this.API_URL}/${this.maestroEdicion.id}`, this.maestroEdicion)
      .subscribe({
        next: () => {
          this.cargarMaestros();
          this.cerrarModal();
        },
        error: (err) => console.error(err)
      });
  }

  // 🔹 DELETE
  eliminar(id: number): void {
    if(confirm('¿Eliminar maestro?')) {
      this.http.delete(`${this.API_URL}/${id}`)
        .subscribe(() => this.cargarMaestros());
    }
  }

  limpiar(): void {
    this.maestro = this.maestroVacio();
  }

  cerrarModal(): void {
    this.modalEdicionVisible = false;
    this.maestroEdicion = this.maestroVacio();
  }

  private maestroVacio(): Maestro {
    return { id: 0, nombre: '', apellido: '', grupo: '', correo: '' };
  }
}