import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-forum-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Fórum dos Voluntários</h2>
    <p>Espaço para combinar tarefas, tirar dúvidas e registrar ideias.</p>
    <ul>
      <li>Boas-vindas e Apresentações</li>
      <li>Logística das Cestas e Quentinhas</li>
      <li>Doações e Parcerias</li>
    </ul>
    <p style="opacity:.7">MVP: simples, depois podemos integrar com o app existente.</p>
  `
})
export class ForumPageComponent {}
