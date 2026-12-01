import { Component, OnInit } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { ProductService } from '../../services/product.service';

@Component({
  selector: 'app-product-form', standalone: true, imports: [ReactiveFormsModule],
  templateUrl: './product-form.component.html'
})
export class ProductFormComponent implements OnInit {
  id: number | null = null;
  form;

  constructor(private fb: FormBuilder, private ps: ProductService,
              private route: ActivatedRoute, private router: Router) {
    this.form = this.fb.group({
      name: ['', Validators.required],
      description: [''],
      category: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(1)]],
      quantity: [1, [Validators.required, Validators.min(0)]]
    });
  }

  ngOnInit() {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.id = +idParam;
      this.ps.getProductById(this.id).subscribe(p => this.form.patchValue(p));
    }
  }

  onSubmit() {
    if (this.form.invalid) { this.form.markAllAsTouched(); return; }
    const product: any = this.form.value;
    const call = this.id ? this.ps.updateProduct(this.id, product) : this.ps.addProduct(product);
    call.subscribe(() => this.router.navigate(['/admin']));
  }
}