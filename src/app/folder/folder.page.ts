import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common'; 
// 1. Importamos las herramientas para Formularios Reactivos
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { 
  IonHeader, IonToolbar, IonButtons, 
  IonMenuButton, IonTitle, IonContent, 
  IonCard, IonCardHeader, IonCardTitle, IonCardContent,
  IonList, IonItem, IonIcon, IonLabel,
  // 2. Importamos los nuevos componentes visuales que usaremos en el formulario
  IonInput, IonTextarea, IonButton, IonText, ToastController
} from '@ionic/angular/standalone';

@Component({
  selector: 'app-folder',
  templateUrl: './folder.page.html',
  styleUrls: ['./folder.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    // 3. Declaramos el módulo de formularios y los componentes visuales aquí
    ReactiveFormsModule,
    IonHeader, IonToolbar, IonButtons, 
    IonMenuButton, IonTitle, IonContent, 
    IonCard, IonCardHeader, IonCardTitle, IonCardContent,
    IonList, IonItem, IonIcon, IonLabel,
    IonInput, IonTextarea, IonButton, IonText
  ],
})

export class FolderPage implements OnInit {
  public folder!: string;
  private activatedRoute = inject(ActivatedRoute);

  // 4. Declaramos el grupo del formulario y sus dependencias
  public contactoForm: FormGroup;
  private formBuilder = inject(FormBuilder);
  private toastController = inject(ToastController);

  constructor() {
    // 5. Inicializamos las validaciones (Mínimo de caracteres, formato de email, etc.)
    this.contactoForm = this.formBuilder.group({
      nombre: ['', [Validators.required, Validators.minLength(3)]],
      email: ['', [Validators.required, Validators.email]],
      mensaje: ['', [Validators.required, Validators.minLength(10)]]
    });
  }

  ngOnInit() {
    this.folder = this.activatedRoute.snapshot.paramMap.get('id') as string;
  }

  // 6. Método que ejecuta la interacción al dar click en "Enviar"
  async enviarMensaje() {
    if (this.contactoForm.valid) {
      console.log('Datos procesados:', this.contactoForm.value);
      
      // Muestra un mensaje flotante de éxito
      const toast = await this.toastController.create({
        message: '¡Mensaje enviado con éxito!',
        duration: 2000,
        color: 'success',
        position: 'bottom'
      });
      await toast.present();

      // Limpia los campos del formulario tras enviarlo
      this.contactoForm.reset();
    } else {
      // Si hay error, marca los campos para que la vista HTML muestre los textos en rojo
      this.contactoForm.markAllAsTouched();
    }
  }
}