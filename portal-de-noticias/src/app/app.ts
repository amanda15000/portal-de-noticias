import { Component, signal } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { Inicio } from './inicio/inicio';
import { Tutoriais } from './tutoriais/tutoriais';
import { Documentacao } from './documentacao/documentacao';
import { Autor } from './autor/autor';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { Noticias } from './noticias/noticias';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Inicio,Tutoriais,Documentacao,Autor,RouterLink,Header,Footer,Noticias],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('portal-de-noticias');
}
