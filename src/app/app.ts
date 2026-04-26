import { Component, OnInit, signal } from '@angular/core';
import { FormulaireContact } from './formulaire-contact/formulaire-contact';
import { ListeContacts } from './liste-contacts/liste-contacts';
import { Contact } from './contact.interface';
@Component({
  selector: 'app-root',
  imports: [FormulaireContact,ListeContacts],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App implements OnInit {
  title='gestion-contacts';
   contacts: Contact[] = []; 
  // constructor : injection uniquement (vide ici) 
  constructor() { } 
 
  // ngOnInit : initialisation des données 
  ngOnInit(): void { 
    // Pré-remplir avec 2 contacts démo 
    this.contacts = [ 
      { nom: 'Ali Benali', email: 'ali@example.com', telephone: '0600000001' }, 
      { nom: 'Sara Alami', email: 'sara@example.com', telephone: '0600000002' }, 
    ]; 
    console.log('AppComponent initialisé avec', this.contacts.length, 'contacts'); 
  } 
 
  ajouterContact(contact: Contact): void { 
    this.contacts = [...this.contacts, contact]; // Nouvelle référence ! 
  }
  supprimerContact(index: number): void { 
  this.contacts = this.contacts.filter((_, i) => i !== index); 
  console.log(`Contact ${index} supprimé. Reste : ${this.contacts.length}`); 
  } 
  // app.component.ts 
get nombreContacts(): number { 
  return this.contacts.length; 
}
 
get messageStatut(): string { 
  if (this.contacts.length === 0) return 'Carnet vide'; 
  if (this.contacts.length === 1) return '1 contact'; 
  return `${this.contacts.length} contacts`; 
} 
}
