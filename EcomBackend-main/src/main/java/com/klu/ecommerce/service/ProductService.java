package com.klu.ecommerce.service;

import com.klu.ecommerce.entity.Product;
import com.klu.ecommerce.repository.ProductRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.List;
import java.util.UUID;

@Service
public class ProductService {

    private final ProductRepository productRepository;

    @Value("${app.upload.dir}")
    private String uploadDir;

    public ProductService(ProductRepository productRepository) {
        this.productRepository = productRepository;
    }

    public List<Product> getAllProducts() {
        return productRepository.findAll();
    }

    public List<Product> getProductsByCategory(String category) {
        return productRepository.findByCategoryOrderByCreatedAtDesc(category);
    }

    public List<Product> getFeaturedProducts() {
        return productRepository.findByFeaturedTrue();
    }

    public List<Product> searchProducts(String keyword) {
        return productRepository.searchProducts(keyword);
    }

    public Product getProductById(Long id) {
        return productRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Product not found with id: " + id));
    }

    public Product createProduct(String name, String description, String category, String brand,
                                  double price, double originalPrice, int stock, boolean featured,
                                  MultipartFile image) throws IOException {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setCategory(category);
        product.setBrand(brand);
        product.setPrice(price);
        product.setOriginalPrice(originalPrice > 0 ? originalPrice : null);
        product.setStock(stock);
        product.setFeatured(featured);
        product.setRating(4.0 + Math.random());

        if (image != null && !image.isEmpty()) {
            String imageUrl = saveImage(image);
            product.setImageUrl(imageUrl);
        }

        return productRepository.save(product);
    }

    public Product createProductWithUrl(String name, String description, String category, String brand,
                                         double price, double originalPrice, int stock, boolean featured, String imageUrl) {
        Product product = new Product();
        product.setName(name);
        product.setDescription(description);
        product.setCategory(category);
        product.setBrand(brand);
        product.setPrice(price);
        product.setOriginalPrice(originalPrice > 0 ? originalPrice : null);
        product.setStock(stock);
        product.setFeatured(featured);
        product.setImageUrl(imageUrl);
        product.setRating(3.5 + Math.random() * 1.5);
        product.setReviewCount((int)(Math.random() * 200 + 10));
        return productRepository.save(product);
    }

    public Product updateProduct(Long id, String name, String description, String category, String brand,
                                  double price, double originalPrice, int stock, boolean featured,
                                  MultipartFile image) throws IOException {
        Product product = getProductById(id);
        product.setName(name);
        product.setDescription(description);
        product.setCategory(category);
        product.setBrand(brand);
        product.setPrice(price);
        product.setOriginalPrice(originalPrice > 0 ? originalPrice : null);
        product.setStock(stock);
        product.setFeatured(featured);

        if (image != null && !image.isEmpty()) {
            String imageUrl = saveImage(image);
            product.setImageUrl(imageUrl);
        }

        return productRepository.save(product);
    }

    public void deleteProduct(Long id) {
        productRepository.deleteById(id);
    }

    private String saveImage(MultipartFile file) throws IOException {
        String fileName = UUID.randomUUID() + "_" + file.getOriginalFilename();
        Path uploadPath = Paths.get(uploadDir);
        Files.createDirectories(uploadPath);
        Files.write(uploadPath.resolve(fileName), file.getBytes());
        return "/api/images/" + fileName;
    }
}
