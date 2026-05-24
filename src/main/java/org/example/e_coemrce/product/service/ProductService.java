package org.example.e_coemrce.product.service;

import org.example.e_coemrce.product.dto.ProductRequest;
import org.example.e_coemrce.product.dto.ProductResponse;
import org.springframework.data.domain.Page;

public interface ProductService {
    Page<ProductResponse> getProducts(String search, String category, int page, int size, String sortBy, String direction);

    ProductResponse getProductById(String id);

    ProductResponse createProduct(ProductRequest request);

    ProductResponse updateProduct(String id, ProductRequest request);

    void deleteProduct(String id);
}

