import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-blog-detail-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <a routerLink="/blog">← Voltar</a>
    <h2 style="margin:.5rem 0">{{ title }}</h2>
    <p>Conteúdo do post "{{ slug }}" vai aqui. Em breve conectaremos a um CMS ou planilha.</p>
  `
})
export class BlogDetailPageComponent {
  slug = this.route.snapshot.paramMap.get('slug') ?? '';
  title = this.slug.replace(/-/g, ' ').replace(/\b\w/g, c => c.toUpperCase());
  constructor(private route: ActivatedRoute) {}
}
