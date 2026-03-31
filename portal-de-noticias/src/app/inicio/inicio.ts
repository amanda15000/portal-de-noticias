import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-inicio',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './inicio.html',
  styleUrl: './inicio.css',
})
export class Inicio {
  // Descrição geral do site
  siteDescricao = 'O seu portal definitivo para atualizações sobre o ecossistema Angular, Tailwind CSS e as tendências mais quentes do desenvolvimento web moderno.';

  // Lista de notícias fictícias
  noticias = [
    {
      titulo: 'O Futuro do Angular: Signals e Performance',
      categoria: 'Angular',
      data: '31 Mar, 2026',
      descricao: 'Descubra como o novo sistema de Signals está revolucionando a forma como gerenciamos estados e renderização em aplicações de larga escala.'
    },
    {
      titulo: 'Tailwind CSS v4: O que esperar?',
      categoria: 'Design',
      data: '30 Mar, 2026',
      descricao: 'Novas engines de processamento prometem deixar o build ainda mais rápido. Confira as classes utilitárias que vão facilitar sua vida.'
    },
    {
      titulo: 'Web Components vs Frameworks',
      categoria: 'Frontend',
      data: '29 Mar, 2026',
      descricao: 'Será que os Web Components nativos vão substituir os frameworks? Analisamos os prós e contras para o mercado em 2026.'
    },
    {
      titulo: 'TypeScript 6.0: Tipagem Estrita',
      categoria: 'JavaScript',
      data: '28 Mar, 2026',
      descricao: 'A nova versão do TypeScript traz melhorias significativas na inferência de tipos para objetos complexos e arrays dinâmicos.'
    }
  ];
}



