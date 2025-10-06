package com.ey.controller;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.ey.dto.AuthRequest;
import com.ey.dto.AuthResponse;
import com.ey.dto.UserDTO;
import com.ey.entity.User;
import com.ey.repository.UserRepository;
import com.ey.security.JwtUtil;
import com.ey.service.UserService;

@RestController

@RequestMapping("/api/auth")

public class AuthController {

	private final AuthenticationManager authManager;
	private final JwtUtil jwtUtil;
	private final UserService userService;
	private final UserRepository userRepo;

	public AuthController(AuthenticationManager authManager, JwtUtil jwtUtil, UserService userService,
			UserRepository userRepo) {
		this.authManager = authManager;
		this.jwtUtil = jwtUtil;
		this.userService = userService;
		this.userRepo = userRepo;
	}

	@PostMapping("/register")
	public String register(@RequestBody UserDTO dto) {
		User u = new User();
		u.setUsername(dto.getUsername());
		u.setPassword(dto.getPassword());
		userService.register(u); // will hash password + assign MEMBER role
		return "Registered successfully";
	}

	@PostMapping("/login")
	public AuthResponse login(@RequestBody AuthRequest req) {
		Authentication auth = authManager
				.authenticate(new UsernamePasswordAuthenticationToken(req.getUsername(), req.getPassword()));

		User user = userRepo.findByUsername(req.getUsername())
				.orElseThrow(() -> new RuntimeException("User not found"));
		String token = jwtUtil.generateToken(user.getUsername(), user.getId(), user.getRole());
		return new AuthResponse(token);
	}

	@GetMapping("/me")
	public User me(Authentication authentication) {
		if (authentication == null)
			return null;
		return userRepo.findByUsername(authentication.getName()).orElse(null);
	}
}
