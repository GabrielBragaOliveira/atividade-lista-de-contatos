import { Component } from '@angular/core';
import { MenubarModule } from 'primeng/menubar';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [MenubarModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss'
})
export class HeaderComponent {

  items: MenuItem[] | undefined = [
    {
      label: 'Home',
      icon: 'pi pi-home',
      url: '/home'
    },
    {
      label: 'Segundo',
      icon: 'pi pi-star',
      url: 'segundo'
    },
    {
      label: 'Home',
      icon: 'pi pi-search',
      url: 'terceiro'
    }
  ]
}
