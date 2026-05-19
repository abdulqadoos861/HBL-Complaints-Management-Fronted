import { Component, Output, Input, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-employee-navbar',
  standalone: true,
  imports: [CommonModule],
  template: `
    <nav class="bg-white shadow-md border-b border-gray-100 sticky top-0 z-50">
      <div class="px-6 md:px-8 py-4 flex justify-between items-center">
        <!-- Logo -->
        <div class="flex items-center gap-4 cursor-pointer" (click)="selectView('dashboard')">
          <div class="bg-[#008269] p-2.5 rounded-xl shadow-md transform hover:rotate-6 transition-all duration-300">
            <i class="fas fa-shield-alt text-white text-xl"></i>
          </div>
          <div>
            <h1 class="text-xl font-black text-gray-900 tracking-tight">HBL <span class="text-[#008269]">Staff</span></h1>
            <p class="text-[10px] font-bold text-gray-400 uppercase tracking-widest leading-none">Internal Portal</p>
          </div>
        </div>

        <!-- Desktop Navigation -->
        <div class="hidden md:flex items-center gap-4">
          <button (click)="selectView('dashboard')" 
            [class]="currentView === 'dashboard' ? 'bg-[#008269]/10 text-[#008269]' : 'text-gray-600 hover:text-[#008269] hover:bg-gray-50'"
            class="text-sm font-bold px-4 py-2 rounded-xl transition-all duration-200">
            Dashboard
          </button>
          <button (click)="selectView('complaints')" 
            [class]="currentView === 'complaints' || currentView === 'addUpdate' ? 'bg-[#008269]/10 text-[#008269]' : 'text-gray-600 hover:text-[#008269] hover:bg-gray-50'"
            class="text-sm font-bold px-4 py-2 rounded-xl transition-all duration-200">
            My Tasks
          </button>
          <button (click)="goToProfile()" 
            class="text-sm font-bold text-gray-600 hover:text-[#008269] hover:bg-gray-50 px-4 py-2 rounded-xl transition-all duration-200">
            My Profile
          </button>
          
          <div class="h-6 w-[1px] bg-gray-200"></div>
          
          <div class="flex items-center gap-3 group cursor-pointer">
            <div class="text-right">
              <p class="text-xs font-black text-gray-900">Staff Member</p>
              <p class="text-[9px] font-bold text-gray-400 uppercase">Online</p>
            </div>
            <button (click)="logout()" class="w-10 h-10 bg-red-50 text-red-600 rounded-xl flex items-center justify-center hover:bg-red-600 hover:text-white transition-all shadow-sm">
              <i class="fas fa-sign-out-alt"></i>
            </button>
          </div>
        </div>

        <!-- Mobile Hamburger Toggle -->
        <button (click)="isMobileMenuOpen = !isMobileMenuOpen" class="md:hidden text-gray-600 focus:outline-none hover:text-[#008269] p-2 rounded-xl hover:bg-gray-50 transition-colors">
          <i class="fas" [ngClass]="isMobileMenuOpen ? 'fa-times text-xl' : 'fa-bars text-xl'"></i>
        </button>
      </div>

      <!-- Mobile Dropdown Drawer -->
      <div *ngIf="isMobileMenuOpen" class="md:hidden bg-gray-50 border-t border-gray-100 p-4 space-y-2 animate-fade-in">
        <button (click)="selectView('dashboard')" 
          [class]="currentView === 'dashboard' ? 'bg-[#008269]/10 text-[#008269]' : 'text-gray-600 hover:text-[#008269]'"
          class="w-full text-left font-bold px-4 py-3 rounded-xl block transition-all">
          <i class="fas fa-chart-line mr-2"></i> Dashboard
        </button>
        <button (click)="selectView('complaints')" 
          [class]="currentView === 'complaints' || currentView === 'addUpdate' ? 'bg-[#008269]/10 text-[#008269]' : 'text-gray-600 hover:text-[#008269]'"
          class="w-full text-left font-bold px-4 py-3 rounded-xl block transition-all">
          <i class="fas fa-tasks mr-2"></i> My Tasks
        </button>
        <button (click)="goToProfile()" 
          class="w-full text-left text-gray-600 hover:text-[#008269] font-bold px-4 py-3 rounded-xl block transition-all">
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
export class EmployeeNavbarComponent {
  @Input() currentView: 'dashboard' | 'complaints' | 'addUpdate' = 'dashboard';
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
