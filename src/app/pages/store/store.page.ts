import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-store-page',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `
    <h2>Loja Solidária</h2>
    <div class="grid">
      <div class="card" *ngFor="let p of products">
        <img [src]="p.image" [alt]="p.name" />
        <h3>{{p.name}}</h3>
        <p>{{p.price | currency:'BRL'}}</p>
        <button (click)="addToCart(p)">Adicionar ao carrinho</button>
      </div>
    </div>
    <a routerLink="/carrinho">Ver carrinho →</a>
  `,
  styles: [`
    .grid { display:grid; grid-template-columns: repeat(auto-fill,minmax(180px,1fr)); gap:1rem; }
    .card { border:1px solid #e5e5e5; border-radius:.75rem; padding:.75rem; }
    img { width:100%; height:140px; object-fit:cover; border-radius:.5rem; background:#f8f8f8; }
    button { background: var(--brand-green); color:#fff; border:0; border-radius:.5rem; padding:.5rem .75rem; cursor:pointer; }
  `]
})
export class StorePageComponent {
  products = [
    { id: 'camisa', name: 'Camisa Nossa Raiz', price: 60, image: 'assets/prod-camisa.jpg' },
    { id: 'caneca', name: 'Caneca Nossa Raiz', price: 40, image: 'assets/prod-caneca.jpg' },
    { id: 'sacola', name: 'Sacola Ecológica', price: 30, image: 'assets/prod-sacola.jpg' },
  ];

  private isBrowser(){ return typeof window !== 'undefined' && !!window.localStorage; }
  addToCart(p: any) {
    const cart = this.isBrowser() ? JSON.parse(window.localStorage.getItem('cart') || '[]') : [];
    const existing = cart.find((i: any) => i.id === p.id);
    if (existing) existing.qty += 1; else cart.push({ ...p, qty: 1 });
    if (this.isBrowser()) window.localStorage.setItem('cart', JSON.stringify(cart));
    alert('Adicionado!');
  }
}
