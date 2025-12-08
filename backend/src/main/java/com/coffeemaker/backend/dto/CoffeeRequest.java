package com.coffeemaker.backend.dto;

import lombok.Data;

@Data
public class CoffeeRequest {
    private String type;
    private int sugar;
    private int milk;
}
