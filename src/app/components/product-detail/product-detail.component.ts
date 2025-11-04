import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Product, ProductService } from 'src/app/services/product.service';

@Component({
  selector: 'app-product-detail',
  templateUrl: './product-detail.component.html',
  styleUrls: ['./product-detail.component.scss']
})
export class ProductDetailComponent {
  id: any = null;
  product!: Product | undefined;
  constructor(
    private route: ActivatedRoute,
    private productService: ProductService
  ) {}

  ngOnInit(): void {
    this.id = this.route.snapshot.paramMap.get('id');
    if (this.id) {
      // this.product = this.productService.getProductById(parseInt(this.id));
      this.productService.getProductById(this.id).subscribe((value) => {
        this.product = value;
      });
    }
  }










// name: string | null = null;
//   constructor(private route: ActivatedRoute) {
//     this.name = this.route.snapshot.paramMap.get('name');
//   }



}

