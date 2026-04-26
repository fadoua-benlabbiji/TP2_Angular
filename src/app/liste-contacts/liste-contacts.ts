import { CommonModule } from '@angular/common'; 
import { Component, Input, Output,OnInit, OnDestroy,OnChanges,SimpleChanges ,EventEmitter } from '@angular/core';
import { Contact } from '../contact.interface';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-liste-contacts',
  standalone: true, // important si tu utilises "imports"
  imports: [CommonModule,FormsModule],
  templateUrl: './liste-contacts.html',
  styleUrls: ['./liste-contacts.css'],
})
export class ListeContacts implements OnInit, OnChanges,OnDestroy { 

  @Input() contacts: Contact[] = []; 
  dateChargement: string = ''; 

  // constructor : UNIQUEMENT pour l'injection de services 
  constructor() { 
    console.log('[1] constructor() appelé'); 
  } 

  // ngOnInit : initialisation
  ngOnInit(): void { 
    console.log('[2] ngOnInit() appelé'); 
    console.log(`Contacts reçus : ${this.contacts.length}`); 

    this.dateChargement = new Date().toLocaleTimeString('fr-FR'); 
  } 

  // ngOnDestroy : nettoyage
  ngOnDestroy(): void { 
    console.log('[3] ngOnDestroy() appelé — nettoyage'); 
  } 
   nombreAjouts: number = 0; 
 
  // Appelé à CHAQUE fois que contacts[] change 
  ngOnChanges(changes: SimpleChanges): void { 
    if (changes['contacts']) { 
      const avant = changes['contacts'].previousValue; 
      const apres = changes['contacts'].currentValue; 
      const premier = changes['contacts'].firstChange; 
      console.log('ngOnChanges() appelé'); 
      console.log('  Premier appel ?', premier); 
      console.log('  Avant :', avant?.length ?? 0, 'contact(s)'); 
      console.log('  Après :', apres?.length ?? 0, 'contact(s)'); 
      if (!premier) this.nombreAjouts++; 
    } 
  } 
  @Output() contactSupprime = new EventEmitter<number>(); 
 
supprimer(index: number): void { 
  if (confirm('Confirmer la suppression ?')) { 
    this.contactSupprime.emit(index); 
  }
}
recherche: string = ''; 
 
get contactsFiltres(): Contact[] { 
  if (!this.recherche.trim()) return this.contacts; 
  const terme = this.recherche.toLowerCase(); 
  return this.contacts.filter(c => 
    c.nom.toLowerCase().includes(terme) || 
    c.email.toLowerCase().includes(terme) 
  ); 
}

}