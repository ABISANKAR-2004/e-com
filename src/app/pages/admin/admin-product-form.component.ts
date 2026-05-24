import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import {
  FormArray,
  FormBuilder,
  FormControl,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { ProductService } from '../../core/services/product.service';
import { ToastService } from '../../core/services/toast.service';
import { Product } from '../../core/models/product.model';

@Component({
  selector: 'app-admin-product-form',
  standalone: true,
  imports: [ReactiveFormsModule, NgFor, RouterLink],
  template: `
    <section class="py-5">
      <div class="container">
        <div class="d-flex align-items-center justify-content-between mb-4">
          <h2 class="section-title">{{ isEdit ? 'Edit' : 'Add' }} Product</h2>
          <a class="btn btn-outline-secondary" routerLink="/admin/products">Back</a>
        </div>

        <form class="app-surface p-4" [formGroup]="form" (ngSubmit)="save()">
          <div class="row g-3">
            <div class="col-12 col-md-6">
              <label class="form-label">Title</label>
              <input class="form-control" formControlName="title" />
            </div>
            <div class="col-12 col-md-6">
              <label class="form-label">Category</label>
              <input class="form-control" formControlName="category" />
            </div>
            <div class="col-12">
              <label class="form-label">Description</label>
              <textarea class="form-control" rows="3" formControlName="description"></textarea>
            </div>
            <div class="col-6 col-md-3">
              <label class="form-label">Price</label>
              <input type="number" class="form-control" formControlName="price" />
            </div>
            <div class="col-6 col-md-3">
              <label class="form-label">Stock</label>
              <input type="number" class="form-control" formControlName="stock" />
            </div>
            <div class="col-6 col-md-3">
              <label class="form-label">Rating</label>
              <input type="number" step="0.1" class="form-control" formControlName="rating" />
            </div>
            <div class="col-12">
              <label class="form-label">Image URLs</label>
              <div class="d-flex flex-column gap-2" formArrayName="imageUrls">
                <div class="d-flex gap-2" *ngFor="let ctrl of imageUrls.controls; let i = index">
                  <input class="form-control" [formControlName]="i" />
                  <button type="button" class="btn btn-outline-danger" (click)="removeImage(i)">
                    <i class="bi bi-trash"></i>
                  </button>
                </div>
              </div>
              <button type="button" class="btn btn-outline-secondary mt-2" (click)="addImage()">Add Image</button>
            </div>
          </div>

          <div class="d-flex gap-2 mt-4">
            <button class="btn btn-primary" type="submit" [disabled]="form.invalid">Save</button>
            <button class="btn btn-outline-secondary" type="button" (click)="reset()">Reset</button>
          </div>
        </form>
      </div>
    </section>
  `
})
export class AdminProductFormComponent {
  form: FormGroup<AdminProductFormModel>;

  isEdit = false;
  productId = '';

  constructor(
    private readonly fb: FormBuilder,
    private readonly productService: ProductService,
    private readonly toastService: ToastService,
    private readonly route: ActivatedRoute,
    private readonly router: Router
  ) {
    this.form = this.buildForm();
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.productId = id;
      this.productService.getProduct(id).subscribe((product) => this.patchForm(product));
    }
  }

  get imageUrls(): FormArray<FormControl<string>> {
    return this.form.get('imageUrls') as FormArray<FormControl<string>>;
  }

  addImage(): void {
    this.imageUrls.push(this.fb.nonNullable.control('', Validators.required));
  }

  removeImage(index: number): void {
    if (this.imageUrls.length === 1) {
      return;
    }
    this.imageUrls.removeAt(index);
  }

  save(): void {
    const payload: ProductPayload = this.form.getRawValue();
    if (this.isEdit) {
      this.productService.updateProduct(this.productId, payload).subscribe(() => {
        this.toastService.show({ title: 'Updated', message: 'Product updated.', variant: 'success' });
        this.router.navigate(['/admin/products']);
      });
      return;
    }

    this.productService.createProduct(payload).subscribe(() => {
      this.toastService.show({ title: 'Created', message: 'Product created.', variant: 'success' });
      this.router.navigate(['/admin/products']);
    });
  }

  reset(): void {
    this.form.reset({
      title: '',
      description: '',
      price: 0,
      category: '',
      stock: 0,
      rating: 4.0,
      imageUrls: []
    });
    this.imageUrls.clear();
    this.imageUrls.push(this.fb.nonNullable.control('', Validators.required));
  }

  private buildForm(): FormGroup<AdminProductFormModel> {
    return this.fb.nonNullable.group({
      title: ['', Validators.required],
      description: ['', Validators.required],
      price: [0, [Validators.required, Validators.min(0)]],
      category: ['', Validators.required],
      stock: [0, [Validators.required, Validators.min(0)]],
      rating: [4.0, [Validators.required, Validators.min(0), Validators.max(5)]],
      imageUrls: this.fb.nonNullable.array([this.fb.nonNullable.control('', Validators.required)])
    });
  }

  private patchForm(product: Product): void {
    this.form.patchValue({
      title: product.title,
      description: product.description,
      price: product.price,
      category: product.category,
      stock: product.stock,
      rating: product.rating
    });
    const urls = product.imageUrls.length ? product.imageUrls : [''];
    this.imageUrls.clear();
    urls.forEach((url) => this.imageUrls.push(this.fb.nonNullable.control(url, Validators.required)));
  }
}

type ProductPayload = Omit<Product, 'id' | 'createdAt'>;

type AdminProductFormModel = {
  title: FormControl<string>;
  description: FormControl<string>;
  price: FormControl<number>;
  category: FormControl<string>;
  stock: FormControl<number>;
  rating: FormControl<number>;
  imageUrls: FormArray<FormControl<string>>;
};
