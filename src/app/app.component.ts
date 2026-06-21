import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { 
  IonApp, IonSplitPane, IonMenu, IonContent, 
  IonList, IonListHeader, IonNote, IonMenuToggle, 
  IonItem, IonIcon, IonLabel, IonRouterOutlet 
} from '@ionic/angular/standalone';
import { addIcons } from 'ionicons'; // <--- Importante
import { homeOutline, homeSharp, personOutline, personSharp, mailOutline, mailSharp } from 'ionicons/icons'; // <--- Importar íconos

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: true,
  imports: [
    RouterLink, RouterLinkActive, IonApp, IonSplitPane, 
    IonMenu, IonContent, IonList, IonListHeader, 
    IonNote, IonMenuToggle, IonItem, IonIcon, 
    IonLabel, IonRouterOutlet
  ],
})
export class AppComponent {
  public appPages = [
    { title: 'Inicio', url: '/folder/inicio', icon: 'home' },
    { title: 'Información Personal', url: '/folder/personal', icon: 'person' },
    { title: 'Contacto', url: '/folder/contacto', icon: 'mail' }
  ];

  constructor() {
    // REGISTRO DE ÍCONOS: Esto es lo que hace que aparezcan
    addIcons({ 
      homeOutline, homeSharp, 
      personOutline, personSharp, 
      mailOutline, mailSharp 
    });
  }
}