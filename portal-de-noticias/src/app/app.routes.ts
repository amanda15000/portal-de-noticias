

import { Routes } from '@angular/router';

import { Documentacao } from './documentacao/documentacao';
import { Autor } from './autor/autor';
import { Tutoriais } from './tutoriais/tutoriais';
import { Inicio } from './inicio/inicio';



export const routes: Routes = [ 
    {path:'documentacao',component:Documentacao},
    {path:'autor',component:Autor},
    {path:'tutoriais',component:Tutoriais},
    {path:'inicio',component:Inicio},

];



    