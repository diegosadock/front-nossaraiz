import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

type CartItem = { id: string; name: string; price: number; qty: number };

@Component({
  selector: 'app-cart-page',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Carrinho</h2>
    <table *ngIf="items.length; else vazio">
      <tr><th>Produto</th><th>Qtd</th><th>Preço</th><th>Total</th><th></th></tr>
      <tr *ngFor="let i of items; let idx = index">
        <td>{{i.name}}</td>
        <td>
          <button (click)="dec(idx)">-</button>
          {{i.qty}}
          <button (click)="inc(idx)">+</button>
        </td>
        <td>{{i.price | currency:'BRL'}}</td>
        <td>{{(i.price*i.qty) | currency:'BRL'}}</td>
        <td><button (click)="rm(idx)">Remover</button></td>
      </tr>
    </table>
    <ng-template #vazio><p>Seu carrinho está vazio.</p></ng-template>
    <p *ngIf="items.length" style="text-align:right;font-weight:700">Total: {{ total() | currency:'BRL' }}</p>
    <a *ngIf="items.length" [href]="whatsappUrl()" target="_blank" class="btn">Finalizar pelo WhatsApp</a>
  `,
  styles: [`
    table { width:100%; border-collapse: collapse; }
    th, td { border-bottom: 1px solid #eee; padding:.5rem; text-align:left; }
    button { padding:.2rem .5rem; }
    .btn { background: var(--brand-green); color:#fff; padding:.6rem .9rem; border-radius:.6rem; text-decoration:none; float:right; }
  `]
})
export class CartPageComponent {
  private isBrowser(){ return typeof window !== 'undefined' && !!window.localStorage; }
  items: CartItem[] = this.isBrowser() ? JSON.parse(window.localStorage.getItem('cart') || '[]') : [];
  save() { if (this.isBrowser()) window.localStorage.setItem('cart', JSON.stringify(this.items)); }
  inc(i: number){ this.items[i].qty++; this.save(); }
  dec(i: number){ this.items[i].qty = Math.max(1, this.items[i].qty-1); this.save(); }
  rm(i: number){ this.items.splice(i,1); this.save(); }
  total(){ return this.items.reduce((s,i)=> s + i.price*i.qty, 0); }
  whatsappUrl(){
    const msg = encodeURIComponent('Olá, gostaria de finalizar a compra solidária: ' + this.items.map(i => `${i.qty}x ${i.name}`).join(', ') + ` | Total: R$ ${this.total().toFixed(2)}`);
    return `https://wa.me/5500000000000?text=${msg}`; // ajuste o número depois
  }
}
