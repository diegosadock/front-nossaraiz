import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

type Item = { name: string; target: number; current: number };

@Component({
  selector: 'app-inventory-page',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <h2>Arrecadações do Mês</h2>
    <p>Meta e progresso dos itens que estamos arrecadando.</p>
    <div class="list">
      <div class="it" *ngFor="let x of items; let i = index">
        <div class="row">
          <strong>{{x.name}}</strong>
          <span>{{x.current}} / {{x.target}}</span>
        </div>
        <div class="bar"><span [style.width.%]="(x.current/x.target)*100"></span></div>
        <div class="pledge">
          <input type="number" min="1" [(ngModel)]="quantities[i]" placeholder="Qtd" />
          <button (click)="pledge(i)">Eu contribuo</button>
        </div>
      </div>
    </div>
  `,
  styles: [`
    .list { display:grid; gap:1rem; }
    .row { display:flex; justify-content:space-between; align-items:center; }
    .bar { background:#eee; height:10px; border-radius:999px; overflow:hidden; }
    .bar span { display:block; height:100%; background: var(--brand-green); }
    .pledge { display:flex; gap:.5rem; margin-top:.5rem; }
    input { width:90px; padding:.4rem; }
    button { background: var(--brand-green); color:#fff; border:0; border-radius:.5rem; padding:.5rem .75rem; cursor:pointer; }
  `]
})
export class InventoryPageComponent {
  private isBrowser(){ return typeof window !== 'undefined' && !!window.localStorage; }
  items: Item[] = (this.isBrowser() ? JSON.parse(window.localStorage.getItem('inventory')||'null') : null) || [
    { name: 'Arroz (5kg)', target: 40, current: 12 },
    { name: 'Feijão (1kg)', target: 60, current: 25 },
    { name: 'Óleo (900ml)', target: 40, current: 10 },
    { name: 'Marmitas prontas', target: 150, current: 45 },
  ];
  quantities: number[] = this.items.map(()=>1);
  pledge(i: number){
    const qtd = Math.max(1, Number(this.quantities[i]||1));
    this.items[i].current = Math.min(this.items[i].target, this.items[i].current + qtd);
    if (this.isBrowser()) window.localStorage.setItem('inventory', JSON.stringify(this.items));
  }
}
