package com.klu.ecommerce.dto;

import jakarta.validation.constraints.NotBlank;

public class PlaceOrderRequest {
    @NotBlank
    private String shippingAddress;

    public String getShippingAddress() { return shippingAddress; }
    public void setShippingAddress(String shippingAddress) { this.shippingAddress = shippingAddress; }
}
