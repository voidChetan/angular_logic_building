import {
  Component,
  OnInit,
  OnDestroy,
  HostListener,
  signal,
  computed,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, RouterLinkActive } from '@angular/router';
import { MenuConstant } from '../../core/Constant/Menu.Constant';
import { NavItem } from '../../core/Models/Menu.Model';



@Component({
  selector: 'app-navbar', 
  imports: [CommonModule, RouterModule, RouterLinkActive],
  templateUrl: './navbar.html',
  styleUrls: ['./navbar.css'],
})
export class NavbarComponent implements OnInit, OnDestroy {
  activeMenu = signal<string | null>(null);
  isMobileOpen = signal(false);
  isScrolled = signal(false);
  activeMobileMenu = signal<string | null>(null);

  navItems: NavItem[] = MenuConstant.navItems;

  @HostListener('window:scroll')
  onScroll() {
    this.isScrolled.set(window.scrollY > 20);
  }

  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    const target = event.target as HTMLElement;
    if (!target.closest('.nav-item') && !target.closest('.mega-menu')) {
      this.activeMenu.set(null);
    }
  }

  ngOnInit() {}
  ngOnDestroy() {}

  toggleMenu(label: string) {
    this.activeMenu.update((v) => (v === label ? null : label));
  }

  toggleMobile() {
    this.isMobileOpen.update((v) => !v);
    if (!this.isMobileOpen()) this.activeMobileMenu.set(null);
  }

  toggleMobileSubmenu(label: string) {
    this.activeMobileMenu.update((v) => (v === label ? null : label));
  }

  isMenuActive(label: string) {
    return this.activeMenu() === label;
  }

  isMobileSubmenuActive(label: string) {
    return this.activeMobileMenu() === label;
  }
}
