package com.klu.ecommerce.repository;

import com.klu.ecommerce.entity.CartItem;
import com.klu.ecommerce.entity.Product;
import com.klu.ecommerce.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface CartItemRepository extends JpaRepository<CartItem, Long> {
    List<CartItem> findByUser(User user);
    Optional<CartItem> findByUserAndProduct(User user, Product product);
    void deleteByUser(User user);
    int countByUser(User user);
}
