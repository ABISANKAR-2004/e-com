package org.example.e_coemrce.product.dto;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;

public record ProductResponse(
        String id,
        String title,
        String description,
        BigDecimal price,
        String category,
        Integer stock,
        List<String> imageUrls,
        Double rating,
        Instant createdAt
) {
}

