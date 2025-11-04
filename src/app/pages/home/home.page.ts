import { Component } from '@angular/core';

@Component({
  selector: 'app-home-page',
  standalone: true,
  template: `
    <section>
      <h1>Projeto Nossa Raiz</h1>
      <p>Ações mensais com cestas básicas e quentinhas. Junte-se a nós! 💚</p>
      <div class="cta">
        <a routerLink="/estoque" class="btn">Ver arrecadações do mês</a>
        <a routerLink="/forum" class="btn outline">Fórum dos voluntários</a>
      </div>
    </section>
  `,
  styles: [`
    h1 { color: var(--brand-green); margin: .25rem 0 0; font-size: 2rem; }
    .cta { margin-top: 1rem; display:flex; gap:.75rem; flex-wrap:wrap; }
    .btn { background: var(--brand-green); color: white; padding: .6rem .9rem; border-radius: .6rem; text-decoration: none; font-weight:700; }
    .btn.outline { background: transparent; color: var(--brand-green); border:2px solid var(--brand-green); }
  `]
})
export class HomePageComponent {}
