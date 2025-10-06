package com.ey.security;

import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.ey.entity.User;
import com.ey.repository.UserRepository;

@Configuration
public class DataInitializer implements CommandLineRunner {
	private final UserRepository userRepo;
	private final PasswordEncoder passwordEncoder;

	public DataInitializer(UserRepository userRepo, PasswordEncoder passwordEncoder) {
		this.userRepo = userRepo;
		this.passwordEncoder = passwordEncoder;
	}

	@Override
	public void run(String... args) throws Exception {
		String scrumUsername = "scrum";
		if (userRepo.findByUsername(scrumUsername).isEmpty()) {
			User scrum = new User();
			scrum.setUsername(scrumUsername);

			scrum.setPassword(passwordEncoder.encode("Scrum@123"));
			scrum.setRole("SCRUM_MASTER");
			userRepo.save(scrum);
			System.out.println("Created default Scrum Master user: username='scrum', password='Scrum@123'");
		} else {
			System.out.println("Scrum master already exists.");
		}
	}
}