
/*
* File: app.routes.ts
* Author: Méhes Ádám
* Copyright: 2026, Méhes Ádám
* Group: Szoft II-E
* Date: 2026-12-07
* Github: https://github.com/BopAdam/legjobbzen-k.git
* Licenc: MIT
*/







import { Routes } from '@angular/router';
import { AboutComponent } from './about-component/about-component';
import { HomeComponent } from './home-component/home-component';
import { ZenekComponent } from './zenek-component/zenek-component';

export const routes: Routes = [
    {path:"",component:HomeComponent},
    {path:"home", component:HomeComponent}, 
    {path:"about", component:AboutComponent},  
    {path:"zenek", component:ZenekComponent} 


];
