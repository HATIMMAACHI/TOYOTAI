package com.toyota.backend.service;

import com.toyota.backend.entity.Role;
import com.toyota.backend.entity.User;
import com.toyota.backend.repository.RoleRepository;
import com.toyota.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UserService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private RoleRepository roleRepository;

    private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();

    public User registerUser(User user) {
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        user.setRole(resolveRole(user.getRole(), "RECEPTIONNISTE"));
        return userRepository.save(user);
    }

    public Optional<User> findByUsername(String username) {
        return userRepository.findByUsername(username);
    }

    public boolean verifyPassword(String rawPassword, String hashedPassword) {
        return passwordEncoder.matches(rawPassword, hashedPassword);
    }

    public Optional<User> getUserById(Long id) {
        return userRepository.findById(id);
    }

    public List<User> getAllUsers() {
        return userRepository.findAll();
    }

    public User updateUser(Long id, User updatedUser) {
        User existingUser = userRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("User not found"));

        existingUser.setUsername(updatedUser.getUsername());
        existingUser.setRole(resolveRole(updatedUser.getRole(), existingUser.getRole().getName()));

        if (updatedUser.getPassword() != null && !updatedUser.getPassword().isEmpty()) {
            existingUser.setPassword(passwordEncoder.encode(updatedUser.getPassword()));
        }

        return userRepository.save(existingUser);
    }

    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }

    public User createUser(User user) {
        return registerUser(user);
    }

    public List<User> getAllTechnicians() {
        return userRepository.findByRole_Name("RECEPTIONNISTE");
    }

    public List<User> getAllAdmins() {
        return userRepository.findByRole_Name("ADMIN");
    }

    private Role resolveRole(Role requestedRole, String defaultRoleName) {
        if (requestedRole != null && requestedRole.getId() != null) {
            return roleRepository.findById(requestedRole.getId())
                    .orElseThrow(() -> new RuntimeException("Role not found"));
        }

        String roleName = requestedRole != null && requestedRole.getName() != null
                ? requestedRole.getName()
                : defaultRoleName;

        return roleRepository.findByName(roleName)
                .orElseThrow(() -> new RuntimeException("Role not found: " + roleName));
    }
}
