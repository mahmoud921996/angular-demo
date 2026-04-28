import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-employee',
  templateUrl: './employee.component.html',
  styleUrl: './employee.component.scss',
})
export class EmployeeComponent implements OnInit {
  id: number;
  constructor(private activatedRoute: ActivatedRoute) {}
  ngOnInit() :void{
    this.activatedRoute.params.subscribe((params) => {
      this.id = +params['id'];
    });
  }
}
