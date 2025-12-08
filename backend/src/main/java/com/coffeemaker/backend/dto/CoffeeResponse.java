package com.coffeemaker.backend.dto;

import lombok.AllArgsConstructor;
import lombok.Data;

@Data
@AllArgsConstructor
public class CoffeeResponse {
    private boolean success;
    private String message;
}
