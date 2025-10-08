import { Injectable } from "@angular/core";

export interface Contato{
    id?: number;
    nome:string;
    telefone: string
}

@Injectable({
    providedIn: 'root'
})

export class ContatoService{
    listaContatos: Contato[] = [];
    id: number = 0;
    constructor(){}


    add(contato: Contato){
        contato.id = this.proximoId()
        this.listaContatos.push(contato);
    }

    private proximoId(): number{
        return this.id++;
    }

    findAll(): Contato[] { 
    return this.listaContatos;
  }
}