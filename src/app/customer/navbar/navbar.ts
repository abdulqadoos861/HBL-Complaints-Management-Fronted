import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-customer-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="bg-white shadow-lg sticky top-0 z-50">
      <div class="px-6 py-4 flex justify-between items-center">
        <!-- Logo -->
        <div class="flex items-center gap-3 cursor-pointer" (click)="selectView('dashboard')">
          <img src="/favicon.png" class="h-10" alt="HBL">
          <h1 class="text-xl font-bold text-gray-900 tracking-tight">Customer <span class="text-[#008269]">Care</span></h1>
        </div>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:flex items-center gap-6">
          <button (click)="selectView('dashboard')" class="text-sm font-bold text-gray-600 hover:text-[#008269] transition-colors">Dashboard</button>
          <button (click)="selectView('register')" class="text-sm font-bold text-gray-600 hover:text-[#008269] transition-colors">New Complaint</button>
          <button (click)="selectView('list')" class="text-sm font-bold text-gray-600 hover:text-[#008269] transition-colors">Track Status</button>
          <button (click)="goToProfile()" class="text-sm font-bold text-gray-600 hover:text-[#008269] transition-colors">My Profile</button>
          
          <div class="h-6 w-[1px] bg-gray-200"></div>
          
          <button (click)="logout()" class="text-sm font-bold text-red-600 hover:bg-red-50 px-4 py-2 rounded-lg transition-all">
            Logout
          </button>
        </div>

        <!-- Mobile Hamburger Toggle -->
        <button (click)="isMobileMenuOpen = !isMobileMenuOpen" class="md:hidden text-gray-600 focus:outline-none hover:text-[#008269] p-2 rounded-xl hover:bg-gray-50 transition-colors">
          <i class="fas" [ngClass]="isMobileMenuOpen ? 'fa-times text-xl' : 'fa-bars text-xl'"></i>
        </button>
      </div>

      <!-- Mobile Dropdown Drawer -->
      <div *ngIf="isMobileMenuOpen" class="md:hidden bg-gray-50 border-t border-gray-100 p-4 space-y-2 animate-fade-in">
        <button (click)="selectView('dashboard')" class="w-full text-left font-bold px-4 py-3 rounded-xl block text-gray-600 hover:text-[#008269] transition-all">
          <i class="fas fa-chart-line mr-2"></i> Dashboard
        </button>
        <button (click)="selectView('register')" class="w-full text-left font-bold px-4 py-3 rounded-xl block text-gray-600 hover:text-[#008269] transition-all">
          <i class="fas fa-plus-circle mr-2"></i> New Complaint
        </button>
        <button (click)="selectView('list')" class="w-full text-left font-bold px-4 py-3 rounded-xl block text-gray-600 hover:text-[#008269] transition-all">
          <i class="fas fa-search mr-2"></i> Track Status
        </button>
        <button (click)="goToProfile()" class="w-full text-left font-bold px-4 py-3 rounded-xl block text-gray-600 hover:text-[#008269] transition-all">
          <i class="fas fa-user-circle mr-2"></i> My Profile
        </button>
        <div class="h-[1px] bg-gray-200 my-2"></div>
        <button (click)="logout()" class="w-full text-left text-red-600 hover:bg-red-50 font-bold px-4 py-3 rounded-xl block transition-all">
          <i class="fas fa-sign-out-alt mr-2"></i> Logout
        </button>
      </div>
    </nav>
  `
})
export class CustomerNavbarComponent {
  @Output() viewChanged = new EventEmitter<'dashboard' | 'register' | 'list'>();
  isMobileMenuOpen = false;

  constructor(private http: HttpClient, private router: Router) {}

  selectView(view: 'dashboard' | 'register' | 'list') {
    this.isMobileMenuOpen = false;
    this.viewChanged.emit(view);
  }

  goToProfile() {
    this.router.navigate(['/profile']);
  }

  logout() {
    this.http.post('http://localhost:3000/api/logout', {}, { withCredentials: true }).subscribe({
      next: () => this.router.navigate(['/login']),
      error: () => this.router.navigate(['/login'])
    });
  }
}
