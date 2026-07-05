package com.klu.ecommerce.controller;

import com.klu.ecommerce.dto.AddToCartRequest;
import com.klu.ecommerce.dto.UpdateQuantityRequest;
import com.klu.ecommerce.entity.CartItem;
import com.klu.ecommerce.service.CartService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/cart")
@CrossOrigin(origins = "http://localhost:5173")
public class CartController {

    private final CartService cartService;

    public CartController(CartService cartService) {
        this.cartService = cartService;
    }

    @GetMapping
    public ResponseEntity<List<CartItem>> getCart(@AuthenticationPrincipal UserDetails userDetails) {
        return ResponseEntity.ok(cartService.getCart(userDetails.getUsername()));
    }

    @PostMapping("/add")
    public ResponseEntity<?> addToCart(@AuthenticationPrincipal UserDetails userDetails,
                                        @RequestBody AddToCartRequest request) {
        try {
            CartItem item = cartService.addToCart(userDetails.getUsername(), request);
            return ResponseEntity.ok(item);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @PutMapping("/{itemId}")
    public ResponseEntity<?> updateQuantity(@AuthenticationPrincipal UserDetails userDetails,
                                             @PathVariable Long itemId,
                                             @RequestBody UpdateQuantityRequest request) {
        try {
            CartItem item = cartService.updateQuantity(itemId, request.getQuantity(), userDetails.getUsername());
            if (item == null) {
                return ResponseEntity.ok(Map.of("message", "Item removed"));
            }
            return ResponseEntity.ok(item);
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/{itemId}")
    public ResponseEntity<?> removeItem(@AuthenticationPrincipal UserDetails userDetails,
                                         @PathVariable Long itemId) {
        try {
            cartService.removeItem(itemId, userDetails.getUsername());
            return ResponseEntity.ok(Map.of("message", "Item removed"));
        } catch (RuntimeException e) {
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @DeleteMapping("/clear")
    public ResponseEntity<?> clearCart(@AuthenticationPrincipal UserDetails userDetails) {
        cartService.clearCart(userDetails.getUsername());
        return ResponseEntity.ok(Map.of("message", "Cart cleared"));
    }
}
