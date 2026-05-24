package org.example.e_coemrce.product.repository;

import org.example.e_coemrce.product.model.Product;
import org.springframework.data.mongodb.repository.MongoRepository;

public interface ProductRepository extends MongoRepository<Product, String> {
}

