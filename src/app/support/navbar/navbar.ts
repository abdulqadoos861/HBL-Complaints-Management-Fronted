import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-support-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="bg-white shadow-lg border-b border-gray-100 sticky top-0 z-50">
      <div class="px-6 py-4 flex justify-between items-center">
        <!-- Logo -->
        <div class="flex items-center gap-4 cursor-pointer" (click)="selectView('dashboard')">
          <div class="bg-[#0052cc] p-2 rounded-xl">
            <i class="fas fa-headset text-white text-xl"></i>
          </div>
          <div>
            <h1 class="text-xl font-black text-gray-900 tracking-tight">HBL <span class="text-[#0052cc]">Support</span></h1>
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Helpdesk Portal</p>
          </div>
        </div>

        <!-- Desktop Navigation Links -->
        <div class="hidden md:flex items-center gap-6">
          <button (click)="selectView('dashboard')" class="text-sm font-bold text-gray-600 hover:text-[#0052cc] transition-colors">Dashboard</button>
          <button (click)="selectView('complaints')" class="text-sm font-bold text-gray-600 hover:text-[#0052cc] transition-colors">Pending Complaints</button>
          <button (click)="goToProfile()" class="text-sm font-bold text-gray-600 hover:text-[#0052cc] transition-colors">My Profile</button>
          
          <div class="h-6 w-[1px] bg-gray-200"></div>
          
          <div class="flex items-center gap-3 group cursor-pointer">
            <div class="text-right">
              <p class="text-xs font-black text-gray-900">Support Agent</p>
              <p class="text-[9px] font-bold text-gray-400 uppercase">Online</p>
            </div>
            <button (click)="logout()" class="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all">
              <i class="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>

        <!-- Mobile Hamburger Toggle -->
        <button (click)="isMobileMenuOpen = !isMobileMenuOpen" class="md:hidden text-gray-600 focus:outline-none hover:text-[#0052cc] p-2 rounded-xl hover:bg-gray-50 transition-colors">
          <i class="fas" [ngClass]="isMobileMenuOpen ? 'fa-times text-xl' : 'fa-bars text-xl'"></i>
        </button>
      </div>

      <!-- Mobile Dropdown Drawer -->
      <div *ngIf="isMobileMenuOpen" class="md:hidden bg-gray-50 border-t border-gray-100 p-4 space-y-2 animate-fade-in">
        <button (click)="selectView('dashboard')" class="w-full text-left font-bold px-4 py-3 rounded-xl block text-gray-600 hover:text-[#0052cc] transition-all">
          <i class="fas fa-chart-line mr-2"></i> Dashboard
        </button>
        <button (click)="selectView('complaints')" class="w-full text-left font-bold px-4 py-3 rounded-xl block text-gray-600 hover:text-[#0052cc] transition-all">
          <i class="fas fa-headset mr-2"></i> Pending Complaints
        </button>
        <button (click)="goToProfile()" class="w-full text-left font-bold px-4 py-3 rounded-xl block text-gray-600 hover:text-[#0052cc] transition-all">
          <i class="fas fa-user-circle mr-2"></i> My Profile
        </button>
        <div class="h-[1px] bg-gray-200 my-2"></div>
        <button (click)="logout()" class="w-full text-left text-red-600 hover:bg-red-50 font-bold px-4 py-3 rounded-xl block transition-all">
          <i class="fas fa-sign-out-alt mr-2"></i> Logout
        </button>
      </div>
    </nav>
  `,
  styles: []
})
export class SupportNavbarComponent {
  @Output() viewChanged = new EventEmitter<'dashboard' | 'complaints'>();
  isMobileMenuOpen = false;

  constructor(private http: HttpClient, private router: Router) {}

  selectView(view: 'dashboard' | 'complaints') {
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
