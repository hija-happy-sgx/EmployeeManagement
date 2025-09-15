import { Component } from '@angular/core';
import { EmployeeModel } from '../../interface/employee-model';
import { EmployeeService } from '../../services/employee-service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-view-employee',
  imports: [CommonModule],
  templateUrl: './view-employee.html',
  styleUrl: './view-employee.css'
})
export class ViewEmployee {
  employees: EmployeeModel[] = [];

  constructor(private empService: EmployeeService) {}

  ngOnInit() {
    this.empService.loadEmployees().subscribe(data => {
      this.employees = data;
    });
  }
}
