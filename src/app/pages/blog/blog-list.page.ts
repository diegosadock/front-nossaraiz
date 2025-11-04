import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-blog-list-page',
  standalone: true,
  imports: [RouterModule],
  template: `
    <h2>Blog</h2>
    <p>Relatos das ações mensais, fotos e novidades.</p>
    <ul>
      <li><a [routerLink]="['/blog','acao-de-outubro']">Ação de Outubro</a></li>
      <li><a [routerLink]="['/blog','acao-de-setembro']">Ação de Setembro</a></li>
    </ul>
  `
})
export class BlogListPageComponent {}
