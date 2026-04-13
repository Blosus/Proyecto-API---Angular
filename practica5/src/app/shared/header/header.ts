import { Component, computed, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { MatToolbar } from '@angular/material/toolbar';
import { CommonModule } from '@angular/common';
import { MatMenuModule  } from '@angular/material/menu';
import { MatIconModule } from '@angular/material/icon';
import { Router } from '@angular/router';


@Component({
  selector: 'app-header',
  imports: [
    MatToolbar,
    CommonModule,
    MatMenuModule,
    MatIconModule],
  templateUrl: './header.html',
  styleUrl: './header.scss',
})
export class Header {

  public readonly auth = inject(AuthService);

  readonly iniciales = computed(() => {
    const name = this.auth.currentUser()?.name;
    return name ? name.toUpperCase().slice(0, 2) : '';
  });

  private readonly router = inject(Router);
  public logout(): void{
    this.auth.logout();
    this.router.navigateByUrl('/login');
  }

}
