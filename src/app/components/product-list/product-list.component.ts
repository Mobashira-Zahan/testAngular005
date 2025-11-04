import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Product, ProductService } from 'src/app/services/product.service';


// interface Product {
//   id: number;
//   name: string;
//   price: number;
//   category: string;
//   image: string;
// }



@Component({
  selector: 'app-product-list',
  templateUrl: './product-list.component.html',
  styleUrls: ['./product-list.component.scss']
})
export class ProductListComponent implements OnInit {
  constructor(private router: Router,private productService : ProductService) {}

  products: Product[] = [];

  ngOnInit(): void {
    this.loadProducts();



    // this.products = this.productService.getProducts();

    // this.productService.getProducts().subscribe((value) => {
    //   this.products = value;


    // }

  }

  deleteProduct(arg0: any) {
    this.productService.deleteProduct(arg0).subscribe();
    this.ngOnInit();
 
}

 

  

  loadProducts() {
    this.productService.getProducts().subscribe((value) => {
      this.products = value;
    
  });
}

 

//   goToDetails(id: number) {
//   this.router.navigate(['/details', id]);
// }

}