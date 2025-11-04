import { NgModule } from '@angular/core';
import { BrowserModule, provideClientHydration } from '@angular/platform-browser';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LayoutComponent } from './layout/layout.component';
import { HomePageComponent } from './pages/home/home.page';
import { BlogListPageComponent } from './pages/blog/blog-list.page';
import { BlogDetailPageComponent } from './pages/blog/blog-detail.page';
import { ForumPageComponent } from './pages/forum/forum.page';
import { StorePageComponent } from './pages/store/store.page';
import { CartPageComponent } from './pages/store/cart.page';
import { InventoryPageComponent } from './pages/inventory/inventory.page';
import { AboutPageComponent } from './pages/misc/about.page';
import { ContactPageComponent } from './pages/misc/contact.page';

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LayoutComponent,
    HomePageComponent,
    BlogListPageComponent,
    BlogDetailPageComponent,
    ForumPageComponent,
    StorePageComponent,
    CartPageComponent,
    InventoryPageComponent,
    AboutPageComponent,
    ContactPageComponent
  ],
  providers: [
    provideClientHydration()
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }
