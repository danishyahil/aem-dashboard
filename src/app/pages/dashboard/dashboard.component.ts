import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../core/services/auth.service';
import { DashboardService } from '../../core/services/dashboard.service';
import { ChartItem, UserRow } from '../../core/models/dashboard.model';
import { ChartConfiguration, ChartData } from 'chart.js';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent implements OnInit {
  loading = true;
  error = '';
  donut: ChartItem[] = [];
  bar: ChartItem[] = [];
  users: UserRow[] = [];

  donutData: ChartData<'doughnut'> = { labels: [], datasets: [] };
  barData: ChartData<'bar'> = { labels: [], datasets: [] };

  donutOptions: ChartConfiguration<'doughnut'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { position: 'bottom' } }
  };
  barOptions: ChartConfiguration<'bar'>['options'] = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } }
  };

  constructor(
    private auth: AuthService,
    private router: Router,
    private dashboard: DashboardService
  ) { }

  ngOnInit() {
    this.dashboard.getDashboard().subscribe({
      next: res => {
        this.donut = res.chartDonut;
        this.bar = res.chartBar;
        this.users = res.tableUsers;

        this.donutData = {
          labels: res.chartDonut.map(d => d.name),
          datasets: [{ data: res.chartDonut.map(d => d.value) }]
        };
        this.barData = {
          labels: res.chartBar.map(b => b.name),
          datasets: [{ data: res.chartBar.map(b => b.value), label: 'Value' }]
        };

        this.loading = false;
      },
      error: () => {
        this.error = 'Failed to load dashboard data';
        this.loading = false;
      }
    });
  }

  logout() {
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}