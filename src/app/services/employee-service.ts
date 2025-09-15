import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { EmployeeModel } from '../interface/employee-model';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class EmployeeService {
  private employees: EmployeeModel[] = [];

  constructor(private http: HttpClient) {}

  
  loadEmployees(): Observable<EmployeeModel[]> {
    if (this.employees.length > 0) {
      return of(this.employees); 
    }

    return this.http.get<EmployeeModel[]>('assets/employees.json').pipe(
      tap(data => this.employees = data)
    );
  }


  getEmployees(): EmployeeModel[] {
    return this.employees;
  }


  addEmployee(emp: EmployeeModel): void {
    this.employees.push(emp);
  }

  deleteEmployee(id: Number): void {
  
  this.employees = this.employees.filter(emp => emp.Id === id);

  }
  updateEmployee(updated: EmployeeModel): void {
    const index = this.employees.findIndex(emp => emp.Id === updated.Id);
    if (index !== -1) {
      this.employees[index] = updated;
    }
  }

  getEmployeeById(id: Number): EmployeeModel | undefined {
    return this.employees.find(emp => emp.Id === id);
  }
}
