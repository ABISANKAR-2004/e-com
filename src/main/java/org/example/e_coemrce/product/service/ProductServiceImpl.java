package org.example.e_coemrce.product.service;

import java.time.Instant;
import java.util.ArrayList;
import java.util.List;
import java.util.Set;
import java.util.regex.Pattern;
import lombok.RequiredArgsConstructor;
import org.example.e_coemrce.product.dto.ProductRequest;
import org.example.e_coemrce.product.dto.ProductResponse;
import org.example.e_coemrce.product.exception.ResourceNotFoundException;
import org.example.e_coemrce.product.model.Product;
import org.example.e_coemrce.product.repository.ProductRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageImpl;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.data.mongodb.core.query.Criteria;
import org.springframework.data.mongodb.core.query.Query;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class ProductServiceImpl implements ProductService {
    private static final int MAX_PAGE_SIZE = 50;
    private static final Set<String> ALLOWED_SORT_FIELDS = Set.of(
            "createdAt",
            "price",
            "title",
            "rating",
            "stock"
    );

    private final ProductRepository productRepository;
    private final MongoTemplate mongoTemplate;

    @Override
    public Page<ProductResponse> getProducts(String search, String category, int page, int size, String sortBy, String direction) {
        int safeSize = Math.min(Math.max(size, 1), MAX_PAGE_SIZE);
        String safeSortBy = ALLOWED_SORT_FIELDS.contains(sortBy) ? sortBy : "createdAt";
        Sort sort = Sort.by(Sort.Direction.fromString(direction), safeSortBy);
        Pageable pageable = PageRequest.of(Math.max(page, 0), safeSize, sort);

        Query query = new Query();
        List<Criteria> criteria = new ArrayList<>();
        if (search != null && !search.isBlank()) {
            String escaped = Pattern.quote(search.trim());
            criteria.add(new Criteria().orOperator(
                    Criteria.where("title").regex(escaped, "i"),
                    Criteria.where("description").regex(escaped, "i")
            ));
        }
        if (category != null && !category.isBlank()) {
            criteria.add(Criteria.where("category").regex("^" + Pattern.quote(category.trim()) + "$", "i"));
        }
        if (!criteria.isEmpty()) {
            query.addCriteria(new Criteria().andOperator(criteria));
        }

        long total = mongoTemplate.count(query, Product.class);
        query.with(pageable);
        List<Product> products = mongoTemplate.find(query, Product.class);

        List<ProductResponse> mapped = products.stream().map(this::toResponse).toList();
        return new PageImpl<>(mapped, pageable, total);
    }

    @Override
    public ProductResponse getProductById(String id) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        return toResponse(product);
    }

    @Override
    public ProductResponse createProduct(ProductRequest request) {
        Product product = Product.builder()
                .title(request.title())
                .description(request.description())
                .price(request.price())
                .category(request.category())
                .stock(request.stock())
                .imageUrls(request.imageUrls())
                .rating(request.rating())
                .createdAt(Instant.now())
                .build();
        return toResponse(productRepository.save(product));
    }

    @Override
    public ProductResponse updateProduct(String id, ProductRequest request) {
        Product product = productRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Product not found"));
        product.setTitle(request.title());
        product.setDescription(request.description());
        product.setPrice(request.price());
        product.setCategory(request.category());
        product.setStock(request.stock());
        product.setImageUrls(request.imageUrls());
        product.setRating(request.rating());
        return toResponse(productRepository.save(product));
    }

    @Override
    public void deleteProduct(String id) {
        if (!productRepository.existsById(id)) {
            throw new ResourceNotFoundException("Product not found");
        }
        productRepository.deleteById(id);
    }

    private ProductResponse toResponse(Product product) {
        return new ProductResponse(
                product.getId(),
                product.getTitle(),
                product.getDescription(),
                product.getPrice(),
                product.getCategory(),
                product.getStock(),
                product.getImageUrls(),
                product.getRating(),
                product.getCreatedAt()
        );
    }
}

