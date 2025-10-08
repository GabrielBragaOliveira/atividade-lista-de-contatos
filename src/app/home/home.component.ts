import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { InputTextModule } from 'primeng/inputtext';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { Contato, ContatoService } from '../services/contato/contato.service';


@Component({
  selector: 'app-home',
  standalone: true,
  imports: [InputTextModule, FormsModule,ButtonModule, CommonModule],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent {

  labelNovoContato: string ='Novo';
  nome: string = '';
  telefone:string ='';

  constructor(private contatoService: ContatoService){

  }

  novoContato(): void{
    console.log('Nome: ' + this.nome)
    console.log('Telefone: ' + this.telefone)
    this.contatoService.add({nome:this.nome, telefone:this.telefone})
    console.log(this.contatoService.findAll())
  }


}
