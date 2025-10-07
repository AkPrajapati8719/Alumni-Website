package com.example.alumni.controller;

import com.example.alumni.model.User;
import com.example.alumni.repository.UserRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.Map;

@RestController
@RequestMapping("/api/auth")
@CrossOrigin(origins = "http://localhost:8081") // Allow frontend to call backend
public class AuthController {

  private final UserRepository repo;
  private final PasswordEncoder encoder;

  public AuthController(UserRepository repo, PasswordEncoder encoder) {
    this.repo = repo;
    this.encoder = encoder;
  }

  @PostMapping("/register")
  public ResponseEntity<?> register(@RequestBody Map<String, String> body) {
    String email = body.get("email");
    String password = body.get("password");

    if (email == null || password == null) {
      return ResponseEntity.badRequest().body("Email and password are required.");
    }

    if (repo.existsByEmail(email)) {
      return ResponseEntity.badRequest().body("Email already exists.");
    }

    User user = new User();
    user.setEmail(email);
    user.setPassword(encoder.encode(password));
    user.setRole("ROLE_ALUMNI");

    repo.save(user);

    return ResponseEntity.ok("Registered successfully!");
  }

  @PostMapping("/login")
  public ResponseEntity<?> login(@RequestBody Map<String, String> body) {
    String email = body.get("email");
    String password = body.get("password");

    if (email == null || password == null) {
      return ResponseEntity.badRequest().body("Email and password are required.");
    }

    User user = repo.findByEmail(email).orElse(null);
    if (user == null || !encoder.matches(password, user.getPassword())) {
      return ResponseEntity.status(401).body("Invalid credentials");
    }

    return ResponseEntity.ok("Login successful for " + email);
  }
}
