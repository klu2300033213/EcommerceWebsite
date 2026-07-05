package com.klu.ecommerce.controller;

import com.klu.ecommerce.entity.Product;
import com.klu.ecommerce.service.ProductService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/admin")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminController {

    private final ProductService productService;

    public AdminController(ProductService productService) {
        this.productService = productService;
    }

    @PostMapping("/products")
    public ResponseEntity<?> createProduct(
            @RequestParam("name") String name,
            @RequestParam("description") String description,
            @RequestParam("category") String category,
            @RequestParam("brand") String brand,
            @RequestParam("price") double price,
            @RequestParam(value = "originalPrice", defaultValue = "0") double originalPrice,
            @RequestParam("stock") int stock,
            @RequestParam(value = "featured", defaultValue = "false") boolean featured,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        try {
            Product product = productService.createProduct(name, description, category, brand,
                    price, originalPrice, stock, featured, file);
            return ResponseEntity.ok(product);
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Failed to save image"));
        }
    }

    @PutMapping("/products/{id}")
    public ResponseEntity<?> updateProduct(
            @PathVariable Long id,
            @RequestParam("name") String name,
            @RequestParam("description") String description,
            @RequestParam("category") String category,
            @RequestParam("brand") String brand,
            @RequestParam("price") double price,
            @RequestParam(value = "originalPrice", defaultValue = "0") double originalPrice,
            @RequestParam("stock") int stock,
            @RequestParam(value = "featured", defaultValue = "false") boolean featured,
            @RequestParam(value = "file", required = false) MultipartFile file) {
        try {
            Product product = productService.updateProduct(id, name, description, category, brand,
                    price, originalPrice, stock, featured, file);
            return ResponseEntity.ok(product);
        } catch (IOException e) {
            return ResponseEntity.internalServerError().body(Map.of("error", "Failed to save image"));
        }
    }

    @DeleteMapping("/products/{id}")
    public ResponseEntity<?> deleteProduct(@PathVariable Long id) {
        try {
            productService.deleteProduct(id);
            return ResponseEntity.ok(Map.of("message", "Product deleted successfully"));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }
}
