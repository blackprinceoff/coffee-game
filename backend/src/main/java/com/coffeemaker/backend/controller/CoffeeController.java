package com.coffeemaker.backend.controller;

import com.coffeemaker.backend.dto.CoffeeRequest;
import com.coffeemaker.backend.dto.CoffeeResponse;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/coffee")
public class CoffeeController {

    @PostMapping("/brew")
    public CoffeeResponse brew(@RequestBody CoffeeRequest request) {
        System.out.println("Отримано замовлення: " + request);

        String msg = "Ваше " + request.getType() + " готове! (Цукор: " + request.getSugar() + ")";

        return new CoffeeResponse(true, msg);
    }
}
