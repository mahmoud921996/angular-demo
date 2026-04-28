import { Component } from '@angular/core';

@Component({
  selector: 'app-pipes',
  templateUrl: './pipes.component.html',
  styleUrl: './pipes.component.scss',
})
export class PipesComponent {
  filteredStatus: '';
  appStatus = new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve('Status from promise');
    }, 2000);
  });
  servers = [
    {
      instanceType: 'medium',
      name: 'production server',
      status: 'stable',
      started: new Date(15, 3, 2022),
      budget: 1000,
      serverLoadingTime: '1.256',
    },
    {
      instanceType: 'large',
      name: 'user database',
      status: 'stable',
      started: new Date(15, 3, 2022),
      budget: 12000,
      serverLoadingTime: '22.56',
    },
    {
      instanceType: 'small',
      name: 'development server',
      status: 'offline',
      started: new Date(15, 3, 2022),
      budget: 1000,
      serverLoadingTime: '3.256',
    },
  ];
  getStatusClasses(server: {
    instanceType: string;
    name: string;
    status: string;
    started: Date;
  }) {
    return {
      'list-group-item-success': server.status === 'stable',
      'list-group-item-warning': server.status === 'offline',
      'list-group-item-danger': server.status === 'critical',
    };
  }
  onAddServer() {
    this.servers.push({
      instanceType: 'medium3',
      name: 'production server4',
      status: 'stable',
      started: new Date(15, 3, 2022),
      budget: 1000,
      serverLoadingTime: '1.256',
    });
  }
}
