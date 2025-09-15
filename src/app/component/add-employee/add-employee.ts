import { Component } from '@angular/core';
import { EmployeeService } from '../../services/employee-service';
import { EmployeeModel } from '../../interface/employee-model';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-add-employee',
  imports: [FormsModule],
  styleUrl: './add-employee.css',
  templateUrl: './add-employee.html'
})
export class AddEmployee {
  employee: EmployeeModel = { Id: 0, Name: '', Email: '', Department: '' };

  constructor(private employeeService: EmployeeService) {}

  createEmployee() {
    if (this.employee.Name && this.employee.Email) {
      this.employeeService.addEmployee({ ...this.employee }); 
      alert('Employee Created!');
      this.clearForm();
    } else {
      alert('Please enter Name and Email');
    }
  }

  updateEmployee() {
    if (!this.employee.Id) {
      alert('Please enter a valid ID to update.');
      return;
    }

    this.employeeService.updateEmployee({ ...this.employee });
    alert('Employee Updated!');
    this.clearForm();
  }

  deleteEmployee() {
    if (!this.employee.Id) {
      alert('Please enter a valid ID to delete.');
      return;
    }

    this.employeeService.deleteEmployee(this.employee.Id);
    alert('Employee Deleted!');
    this.clearForm();
  }

  clearForm() {
    this.employee = { Id: 0, Name: '', Email: '', Department: '' };
  }
}
