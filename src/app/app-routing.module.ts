import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { HomePageComponent } from './pages/home/home.page';
import { BlogListPageComponent } from './pages/blog/blog-list.page';
import { BlogDetailPageComponent } from './pages/blog/blog-detail.page';
import { ForumPageComponent } from './pages/forum/forum.page';
import { StorePageComponent } from './pages/store/store.page';
import { CartPageComponent } from './pages/store/cart.page';
import { InventoryPageComponent } from './pages/inventory/inventory.page';
import { AboutPageComponent } from './pages/misc/about.page';
import { ContactPageComponent } from './pages/misc/contact.page';

const routes: Routes = [
  { path: '', component: HomePageComponent, title: 'Início • Nossa Raiz' },
  { path: 'blog', component: BlogListPageComponent, title: 'Blog • Nossa Raiz' },
  { path: 'blog/:slug', component: BlogDetailPageComponent, title: 'Post • Nossa Raiz' },
  { path: 'forum', component: ForumPageComponent, title: 'Fórum • Voluntários' },
  { path: 'loja', component: StorePageComponent, title: 'Loja Solidária' },
  { path: 'carrinho', component: CartPageComponent, title: 'Carrinho' },
  { path: 'estoque', component: InventoryPageComponent, title: 'Arrecadações • Estoque' },
  { path: 'sobre', component: AboutPageComponent, title: 'Sobre o Projeto' },
  { path: 'contato', component: ContactPageComponent, title: 'Contato' },
  { path: '**', redirectTo: '' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }
