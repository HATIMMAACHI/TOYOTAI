package com.toyota.backend.config;

import com.toyota.backend.entity.Role;
import com.toyota.backend.entity.User;
import com.toyota.backend.repository.RoleRepository;
import com.toyota.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    @Autowired
    private JdbcTemplate jdbcTemplate;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    @Override
    public void run(String... args) throws Exception {
        repairExistingRoleIds();

        Role adminRole = findOrCreateRole("ADMIN");
        Role receptionistRole = findOrCreateRole("RECEPTIONNISTE");

        createOrUpdateSeedUser("admin", "admin123", adminRole);
        createOrUpdateSeedUser("receptionist", "recept123", receptionistRole);

        System.out.println("Database initialization completed");
    }

    private Role findOrCreateRole(String name) {
        return roleRepository.findByName(name)
                .orElseGet(() -> roleRepository.save(new Role(null, name)));
    }

    private void repairExistingRoleIds() {
        jdbcTemplate.update("INSERT IGNORE INTO roles (name) VALUES (?)", "ADMIN");
        jdbcTemplate.update("INSERT IGNORE INTO roles (name) VALUES (?)", "RECEPTIONNISTE");

        Long adminRoleId = jdbcTemplate.queryForObject(
                "SELECT id FROM roles WHERE name = ?",
                Long.class,
                "ADMIN"
        );
        Long receptionistRoleId = jdbcTemplate.queryForObject(
                "SELECT id FROM roles WHERE name = ?",
                Long.class,
                "RECEPTIONNISTE"
        );

        jdbcTemplate.update(
                "UPDATE users SET role_id = ? WHERE username = ? AND (role_id IS NULL OR role_id = 0)",
                adminRoleId,
                "admin"
        );
        jdbcTemplate.update(
                "UPDATE users SET role_id = ? WHERE username = ? AND (role_id IS NULL OR role_id = 0)",
                receptionistRoleId,
                "receptionist"
        );
    }

    private void createOrUpdateSeedUser(String username, String password, Role role) {
        User user = userRepository.findByUsername(username)
                .orElseGet(() -> {
                    User newUser = new User();
                    newUser.setUsername(username);
                    newUser.setPassword(passwordEncoder.encode(password));
                    return newUser;
                });

        if (user.getRole() == null) {
            user.setRole(role);
            userRepository.save(user);
            System.out.println(username + " user initialized");
        }
    }
}
