import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { SegundoComponent } from './segundo/segundo.component';
import { TerceiroComponent } from './terceiro/terceiro.component';

export const routes: Routes = [
    {path: 'home', component: HomeComponent},
    {path: 'segundo', component: SegundoComponent},
    {path: 'terceiro', component: TerceiroComponent}
];
