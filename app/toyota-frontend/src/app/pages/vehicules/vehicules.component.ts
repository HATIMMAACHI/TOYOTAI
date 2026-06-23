import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { VehiculeService } from '../../services/vehicule';
import { ClientService } from '../../services/client';
import { InterventionService } from '../../services/intervention';
import { AuthService } from '../../services/auth.service';
import { Vehicule } from '../../models/vehicule';
import { Client } from '../../models/client';
import { Intervention } from '../../models/intervention';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule } from '@angular/material/table';
import { MatPaginatorModule } from '@angular/material/paginator';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-vehicules',
  imports: [CommonModule, FormsModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule, MatTableModule, MatPaginatorModule, MatSelectModule, MatIconModule],
  templateUrl: './vehicules.html',
  styleUrls: ['./vehicules.css'],
})
export class Vehicules implements OnInit {
  vehicules: Vehicule[] = [];
  filteredVehicules: Vehicule[] = [];
  clients: Client[] = [];
  selectedVehicule: Vehicule | null = null;
  selectedVehiculeHistory: Vehicule | null = null;
  vehicleHistory: Intervention[] = [];
  searchText: string = '';
  newVehicule: Vehicule = {
    marque: '',
    modele: '',
    immatriculation: '',
    annee: new Date().getFullYear(),
    couleur: '',
    kilometrage: 0
  };
  showAddForm: boolean = false;

  constructor(
    private vehiculeService: VehiculeService,
    private interventionService: InterventionService,
    private clientService: ClientService,
    private cdr: ChangeDetectorRef,
    public auth: AuthService
  ) {}

  ngOnInit() {
    this.loadVehicules();
    this.loadClients();
  }

  loadClients() {
    this.clientService.getClients().subscribe({
      next: (data) => {
        this.clients = data;
      },
      error: (err) => {
        console.error('Error loading clients:', err);
        this.clients = [];
      }
    });
  }

  loadVehicules() {
    this.vehiculeService.getVehicules().subscribe({
      next: (data) => {
        this.vehicules = data;
        this.filteredVehicules = data;
        this.cdr.detectChanges();
      },
      error: (err) => {
        console.error('Error loading vehicles:', err);
      }
    });
  }

  searchVehicules() {
    const search = this.searchText.trim().toLowerCase();
    if (!search) {
      this.filteredVehicules = this.vehicules;
      return;
    }

    this.filteredVehicules = this.vehicules.filter(v =>
      v.marque.toLowerCase().includes(search) ||
      v.modele.toLowerCase().includes(search) ||
      v.immatriculation.toLowerCase().includes(search) ||
      (v.couleur?.toLowerCase().includes(search) ?? false) ||
      (v.annee?.toString().includes(search) ?? false)
    );
  }

  viewHistory(vehicule: Vehicule) {
    this.selectedVehiculeHistory = vehicule;
    this.interventionService.getInterventionsByVehicle(vehicule.id!).subscribe({
      next: (data) => {
        this.vehicleHistory = data;
      },
      error: (err) => {
        console.error('Error loading vehicle history:', err);
        this.vehicleHistory = [];
      }
    });
  }

  clearHistory() {
    this.selectedVehiculeHistory = null;
    this.vehicleHistory = [];
  }

  addVehicule() {
    if (this.newVehicule.marque && this.newVehicule.modele && this.newVehicule.immatriculation && (this as any).newVehicule.clientId) {
      // Ensure the payload includes nested client { id: ... } expected by the backend
      (this.newVehicule as any).client = { id: (this as any).newVehicule.clientId };

      this.vehiculeService.addVehicule(this.newVehicule).subscribe({
        next: () => {
          this.loadVehicules();
          this.newVehicule = {
            marque: '',
            modele: '',
            immatriculation: '',
            annee: new Date().getFullYear(),
            couleur: '',
            kilometrage: 0
          };
          this.showAddForm = false;
        },
        error: (err) => {
          console.error('Error adding vehicle:', err);
          alert('Erreur lors de l\'ajout du véhicule');
        }
      });
    } else {
      alert('Veuillez remplir les champs requis: Client, Marque, Modèle, Immatriculation');
    }
  }

  toggleAddForm() {
    this.showAddForm = !this.showAddForm;
  }

  editVehicule(vehicule: Vehicule) {
    this.selectedVehicule = { ...vehicule };
  }

  updateVehicule() {
    if (this.selectedVehicule && this.selectedVehicule.id) {
      this.vehiculeService.updateVehicule(this.selectedVehicule.id, this.selectedVehicule).subscribe({
        next: () => {
          this.loadVehicules();
          this.selectedVehicule = null;
        },
        error: (err) => {
          console.error('Error updating vehicle:', err);
          alert('Erreur lors de la mise à jour du véhicule');
        }
      });
    }
  }

  deleteVehicule(id: number | undefined) {
    if (id && confirm('Êtes-vous sûr de vouloir supprimer ce véhicule ?')) {
      this.vehiculeService.deleteVehicule(id).subscribe({
        next: () => {
          this.loadVehicules();
        },
        error: (err) => {
          console.error('Error deleting vehicle:', err);
          alert('Erreur lors de la suppression du véhicule');
        }
      });
    }
  }
}