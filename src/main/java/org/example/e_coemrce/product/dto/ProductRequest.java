package org.example.e_coemrce.product.dto;

import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.util.List;

public record ProductRequest(
        @NotBlank String title,
        @NotBlank String description,
        @NotNull @Positive BigDecimal price,
        @NotBlank String category,
        @NotNull @Min(0) Integer stock,
        @NotEmpty @Size(max = 8) List<@NotBlank String> imageUrls,
        @NotNull @Min(0) @Max(5) Double rating
) {
}

