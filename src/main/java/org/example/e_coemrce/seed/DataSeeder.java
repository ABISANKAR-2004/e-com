package org.example.e_coemrce.seed;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.List;
import lombok.RequiredArgsConstructor;
import org.example.e_coemrce.product.model.Product;
import org.example.e_coemrce.product.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
@RequiredArgsConstructor
public class DataSeeder implements CommandLineRunner {
    private final ProductRepository productRepository;

    @Value("${app.seed.enabled:true}")
    private boolean enabled;

    @Value("${app.seed.count:12}")
    private int count;

    @Override
    public void run(String... args) {
        if (!enabled || productRepository.count() > 0) {
            return;
        }

        List<Product> products = sampleProducts();
        productRepository.saveAll(products.stream().limit(count).toList());
    }

    private List<Product> sampleProducts() {
        Instant now = Instant.now();
        return List.of(
                Product.builder()
                        .title("Aurora Smartwatch")
                        .description("AMOLED display, 7-day battery, heart-rate tracking.")
                        .price(new BigDecimal("129.99"))
                        .category("Wearables")
                        .stock(42)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%231e40af' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EAurora Smartwatch%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%231e40af' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%231e40af' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 3%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.6)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Nebula Headphones")
                        .description("Noise cancellation, studio-grade sound, fast charge.")
                        .price(new BigDecimal("89.50"))
                        .category("Audio")
                        .stock(70)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%236366f1' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3ENebula Headphones%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%236366f1' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.4)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Lumen Desk Lamp")
                        .description("Minimal LED desk lamp with adjustable brightness.")
                        .price(new BigDecimal("39.00"))
                        .category("Home")
                        .stock(120)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f59e0b' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3ELumen Desk Lamp%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f59e0b' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.2)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Stride Running Shoes")
                        .description("Breathable upper, cushioned sole, lightweight feel.")
                        .price(new BigDecimal("74.95"))
                        .category("Footwear")
                        .stock(55)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23ec4899' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EStride Running Shoes%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23ec4899' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.5)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Nimbus Backpack")
                        .description("Water-resistant 20L backpack with laptop sleeve.")
                        .price(new BigDecimal("59.99"))
                        .category("Bags")
                        .stock(80)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%238b5cf6' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3ENimbus Backpack%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%238b5cf6' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.3)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Pulse Fitness Band")
                        .description("Sleep tracking, hydration reminders, step goals.")
                        .price(new BigDecimal("49.90"))
                        .category("Wearables")
                        .stock(95)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%2306b6d4' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EPulse Fitness Band%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%2306b6d4' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.1)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Crest Coffee Maker")
                        .description("Programmable drip coffee maker with thermal carafe.")
                        .price(new BigDecimal("99.00"))
                        .category("Kitchen")
                        .stock(30)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%2384cc16' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3ECrest Coffee Maker%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%2384cc16' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.4)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Vivid Yoga Mat")
                        .description("Non-slip texture, 6mm thickness, easy to carry.")
                        .price(new BigDecimal("24.99"))
                        .category("Fitness")
                        .stock(140)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%2310b981' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EVivid Yoga Mat%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%2310b981' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.0)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Solstice Sunglasses")
                        .description("Polarized lenses with UV400 protection.")
                        .price(new BigDecimal("29.95"))
                        .category("Accessories")
                        .stock(60)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f97316' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3ESolstice Sunglasses%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23f97316' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.3)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Drift Denim Jacket")
                        .description("Classic fit denim jacket with soft lining.")
                        .price(new BigDecimal("69.00"))
                        .category("Apparel")
                        .stock(40)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%233b82f6' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EDrift Denim Jacket%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%233b82f6' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.2)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Echo Bluetooth Speaker")
                        .description("360-degree sound, waterproof, 12-hour playtime.")
                        .price(new BigDecimal("54.90"))
                        .category("Audio")
                        .stock(88)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23ef4444' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EEcho Bluetooth Speaker%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%23ef4444' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.5)
                        .createdAt(now)
                        .build(),
                Product.builder()
                        .title("Orbit Travel Mug")
                        .description("Vacuum insulated, leak-proof, keeps drinks hot.")
                        .price(new BigDecimal("19.95"))
                        .category("Kitchen")
                        .stock(110)
                        .imageUrls(List.of(
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%238b5cf6' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EOrbit Travel Mug%3C/text%3E%3C/svg%3E",
                                "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='400' height='400'%3E%3Crect fill='%238b5cf6' width='400' height='400'/%3E%3Ctext x='50%25' y='50%25' font-size='16' fill='white' text-anchor='middle' dy='.3em'%3EView 2%3C/text%3E%3C/svg%3E"
                        ))
                        .rating(4.1)
                        .createdAt(now)
                        .build()
        );
    }
}

