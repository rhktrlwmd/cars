import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { timeout } from 'rxjs';
import { DEMO_CARS } from './demo-cars';
import { ReactiveFormsModule, FormGroup, FormControl, Validators } from '@angular/forms';

@Component({
  selector: 'app-cars',
  imports: [ReactiveFormsModule],
  templateUrl: './cars.html',
  styleUrl: './cars.css',
})
export class Cars {
  loading = false;
  loadError = false;
  offlineCatalog = false;
  failedImages = new Set<string>();
  orderMessage = '';
  private requestId = 0;
  http = inject(HttpClient);
  cars: any = [];
  carsFilter = [
    {
      active: true,
      name: 'Все марки',
    },
    {
      active: false,
      name: 'Lamborghini',
    },
    {
      active: false,
      name: 'Ferrari',
    },
    {
      active: false,
      name: 'Porsche',
    },
    {
      active: false,
      name: 'BMW',
    },
    {
      active: false,
      name: 'Mercedes',
    },
    {
      active: false,
      name: 'Chevrolet',
    },
    {
      active: false,
      name: 'Audi',
    },
    {
      active: false,
      name: 'Ford',
    },
  ];

  orderForm = new FormGroup({
    car: new FormControl('', { nonNullable: true, validators: [Validators.required] }),
    name: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/.*\S.*/)] }),
    phone: new FormControl('', { nonNullable: true, validators: [Validators.required, Validators.pattern(/^(?=(?:\D*\d){10,15}\D*$)\+?[0-9 ()-]{10,25}$/)] }),
  });

  ngOnInit() {
    this.getCars("");
  }

  getCars(filter: string) {
    const id = ++this.requestId;
    this.loading = true;
    this.loadError = false;
    this.offlineCatalog = false;
    this.cars = [];
    this.http
      .get<any[]>('https://testologia.ru/cars-data', { params: { filter } })
      .pipe(timeout(5000))
      .subscribe({
        next: (data) => {
          if (id !== this.requestId) return;
          if (!Array.isArray(data) || (!filter && data.length === 0)) {
            this.useDemoCatalog(filter);
            return;
          }
          this.cars = data;
          this.loading = false;
        },
        error: () => {
          if (id !== this.requestId) return;
          this.useDemoCatalog(filter);
        },
      });
  }

  private useDemoCatalog(filter: string) {
    this.cars = DEMO_CARS.filter((car) =>
      car.title.toLowerCase().includes(filter.toLowerCase())
    );
    this.loading = false;
    this.offlineCatalog = true;
  }

  changeFilter(filter: any, carsContent: HTMLElement) {
    this.carsFilter.forEach((el) => (el.active = false));
    filter.active = true;

    this.getCars(filter.name === 'Все марки' ? '' : filter.name);

    carsContent.scrollIntoView({ behavior: 'instant' });
  }

  isError(fieldName: string) {
    const control = this.orderForm.get(fieldName);
    return !!(control?.invalid && (control?.dirty || control?.touched));
  }

  retryCars() {
    const active = this.carsFilter.find((filter) => filter.active);
    this.getCars(active && active.name !== 'Все марки' ? active.name : '');
  }

  selectCar(title: string) {
    this.orderMessage = '';
    this.orderForm.controls.car.setValue(title);
  }

  sendOrder() {
    if (this.orderForm.invalid) {
      this.orderForm.markAllAsTouched();
      return;
    }

    // Portfolio demonstration: no personal information is sent to a server.
    this.orderMessage = 'Демонстрационная заявка принята. Данные не отправлены.';
    this.orderForm.reset();
  }
}
