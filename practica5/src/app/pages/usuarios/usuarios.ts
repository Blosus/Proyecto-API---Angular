import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

interface Usuario {
  id: number;
  nombre: string;
  correo: string;
}

@Component({
  selector: 'app-usuarios',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './usuarios.html',
  styleUrls: ['./usuarios.scss']
})
export class Usuarios implements OnInit {

  private API_URL = 'http://localhost:3000/api/users';

  usuario: Usuario & { contrasena: string } = this.usuarioVacio();

  usuarios: Usuario[] = [];

  usuarioEdicion: Usuario & { contrasena: string } = this.usuarioVacio();
  modalEdicionVisible = false;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.cargarUsuarios();
  }

  cargarUsuarios(): void {
    this.http.get<any[]>(this.API_URL).subscribe({
      next: (data) => {
        this.usuarios = data.map(u => ({
          id: u.id,
          nombre: u.name,
          correo: u.email
        }));
      },
      error: (err) => console.error('Error al cargar usuarios:', err)
    });
  }

  guardar(): void {
    if (!this.usuario.nombre || !this.usuario.correo || !this.usuario.contrasena) {
      alert('Todos los campos son obligatorios');
      return;
    }

    const body = {
      name: this.usuario.nombre,
      email: this.usuario.correo,
      password: this.usuario.contrasena
    };

    this.http.post(this.API_URL, body).subscribe({
      next: () => {
        this.cargarUsuarios();
        this.limpiar();
      },
      error: (err) => console.error('Error al guardar:', err)
    });
  }

  editar(u: Usuario): void {
    this.usuarioEdicion = { ...u, contrasena: '' };
    this.modalEdicionVisible = true;
  }

  actualizar(): void {
    const body = {
      name: this.usuarioEdicion.nombre,
      email: this.usuarioEdicion.correo,
      password: this.usuarioEdicion.contrasena
    };

    this.http.put(`${this.API_URL}/${this.usuarioEdicion.id}`, body).subscribe({
      next: () => {
        this.cargarUsuarios();
        this.cerrarModal();
      },
      error: (err) => console.error('Error al actualizar:', err)
    });
  }

  eliminar(id: number): void {
    if (confirm('¿Eliminar usuario?')) {
      this.http.delete(`${this.API_URL}/${id}`).subscribe({
        next: () => this.cargarUsuarios(),
        error: (err) => console.error('Error al eliminar:', err)
      });
    }
  }

  limpiar(): void {
    this.usuario = this.usuarioVacio();
  }

  cerrarModal(): void {
    this.modalEdicionVisible = false;
    this.usuarioEdicion = this.usuarioVacio();
  }

  private usuarioVacio() {
    return { id: 0, nombre: '', correo: '', contrasena: '' };
  }
}