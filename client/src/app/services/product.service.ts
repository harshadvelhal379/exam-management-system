import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { apiurls } from '../api-urls';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  http = inject(HttpClient);

  getProduct() {
    return this.http.get<any>(
      `${apiurls.ProductApi}getAllProduct`,
      { withCredentials: true }
    );
  }

  insertProductDetails(data: any) {
    return this.http.post<any>(
      `${apiurls.ProductApi}createProduct`,
      data,
      { withCredentials: true }
    );
  }

  deleteProduct(id: any): Observable<any> {
    return this.http.delete<any>(
      `${apiurls.ProductApi}deleteProduct/${id}`,
      { withCredentials: true }
    );
  }

  editProduct(id: any, data: any) {
    return this.http.put<any>(
      `${apiurls.ProductApi}updateProduct/${id}`,
      data,
      { withCredentials: true }
    );
  }

  getProductById(id: any) {
    return this.http.get<any>(
      `${apiurls.ProductApi}getProduct/${id}`,
      
      { withCredentials: true }
    );
  }
}
