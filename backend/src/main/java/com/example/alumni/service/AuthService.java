package com.example.alumni.service;


import com.example.alumni.model.User;
import com.example.alumni.repository.UserRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    // Registration
    public User register(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword())); // 🔑 hash password
        return userRepository.save(user);
    }

    // Login
    public boolean login(String email, String rawPassword) {
        User user = userRepository.findByEmail(email).orElse(null);
        if (user == null) return false;
        return passwordEncoder.matches(rawPassword, user.getPassword()); // 🔑 check hashed password
    }
}
