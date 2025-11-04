import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-layout',
  standalone: true,
  imports: [CommonModule, RouterModule],
  styles: [`
    :host { display: block; min-height: 100dvh; background: var(--bg, #fff); color: var(--text, #1b1b1b); }
    header { position: sticky; top: 0; z-index: 10; background: var(--brand-yellow); border-bottom: 3px solid color-mix(in srgb, var(--brand-green), #000 10%); }
    .bar { max-width: 1100px; margin: 0 auto; padding: .75rem 1rem; display: flex; align-items: center; gap: 1rem; }
    .logo { display:flex; align-items:center; gap:.5rem; font-weight: 800; color: var(--brand-green); text-decoration: none; font-size: 1.1rem; }
    .logo img { width: 36px; height: 36px; object-fit: cover; border-radius: 50%; background: #fff9; }
    nav { margin-left: auto; display: flex; gap: .75rem; flex-wrap: wrap; }
    a.nav { color: #0f291e; text-decoration: none; padding: .4rem .7rem; border-radius: .5rem; font-weight: 600; }
    a.nav.active, a.nav:hover { background: color-mix(in srgb, var(--brand-green) 15%, transparent); color: var(--brand-green); }
    main { max-width: 1100px; margin: 0 auto; padding: 1.25rem; }
    footer { margin-top: auto; background: #0f291e; color: #dff3df; }
    footer .foot { max-width: 1100px; margin: 0 auto; padding: 1rem; font-size: .9rem; display:flex; justify-content:space-between; gap:1rem; }
  `],
  template: `
    <header>
      <div class="bar">
        <a routerLink="/" class="logo">
          <img src="assets/logo2.png" alt="Nossa Raiz" />
          <span>Nossa Raiz</span>
        </a>
        <nav>
          <a routerLink="/" routerLinkActive="active" class="nav" [routerLinkActiveOptions]="{exact: true}">Início</a>
          <a routerLink="/blog" routerLinkActive="active" class="nav">Blog</a>
          <a routerLink="/forum" routerLinkActive="active" class="nav">Fórum</a>
          <a routerLink="/loja" routerLinkActive="active" class="nav">Loja</a>
          <a routerLink="/estoque" routerLinkActive="active" class="nav">Arrecadações</a>
          <a routerLink="/sobre" routerLinkActive="active" class="nav">Sobre</a>
          <a routerLink="/contato" routerLinkActive="active" class="nav">Contato</a>
        </nav>
      </div>
    </header>
    <main>
      <router-outlet />
    </main>
    <footer>
      <div class="foot">
        <span>© {{year}} Nossa Raiz • Projeto Social</span>
        <span>Feito com ❤️ por voluntários</span>
      </div>
    </footer>
  `
})
export class LayoutComponent {
  year = new Date().getFullYear();
}
