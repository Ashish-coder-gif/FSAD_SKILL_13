package com.example.backend13;

import org.springframework.web.bind.annotation.*;

@CrossOrigin(origins = "*")
@RestController
public class MyController {

    @GetMapping("/api")
    public String getData() {
        return "Name: Ashish Dohare | ID: 2400032517";
    }
}