import { Component, OnInit, AfterViewInit, Inject, PLATFORM_ID } from '@angular/core';
import { UserService } from '../../services/user.service';
import { UserFormModuleComponent } from '../../user-form/user-form-module/user-form-module.component';
import { CommonModule, isPlatformBrowser } from '@angular/common';
import { User } from '../../models/user.model';

@Component({
  selector: 'app-user-dashboard',
  standalone: true,
  imports: [CommonModule, UserFormModuleComponent],
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.css']
})
export class UserDashboardComponent implements OnInit, AfterViewInit {

  users: User[] = [];
  showForm = false;
  chart: any;
  Chart: any;

  constructor(
    private userService: UserService,
    @Inject(PLATFORM_ID) private platformId: Object
  ) {}

  ngOnInit() {

    this.userService.users$.subscribe(users => {
      this.users = users;

      if (this.chart) {
        this.updateChart();
      }
    });

  }

  async ngAfterViewInit() {

    if (isPlatformBrowser(this.platformId)) {

      const ChartModule = await import('chart.js/auto');
      this.Chart = ChartModule.default;

      const canvas: any = document.getElementById('roleChart');

      if (canvas) {

        this.chart = new this.Chart(canvas, {
          type: 'pie',
          data: {
            labels: ['Admin', 'Editor', 'Viewer'],
            datasets: [{
              data: [0, 0, 0],
              backgroundColor: ['#1c4980', '#383838', '#6c757d']
            }]
          }
        });

      }

    }

  }

  updateChart() {

    let admin = 0;
    let editor = 0;
    let viewer = 0;

    this.users.forEach(user => {
      if (user.role === 'Admin') admin++;
      if (user.role === 'Editor') editor++;
      if (user.role === 'Viewer') viewer++;
    });

    this.chart.data.datasets[0].data = [admin, editor, viewer];
    this.chart.update();

  }

  openForm() {
    console.log("add user")
    this.showForm = true;
    console.log(this.showForm);
  }

  onUserAdded(user: User) {
    this.userService.addUser(user);
    this.showForm = false;
  }

}