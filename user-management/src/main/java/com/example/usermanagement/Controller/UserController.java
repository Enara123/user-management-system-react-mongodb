package com.example.usermanagement.Controller;

import com.example.usermanagement.Data.User;
import com.example.usermanagement.Data.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@CrossOrigin(origins = "${app.cors.allowed-origin:http://localhost:3000}")
public class UserController {

    @Autowired
    private UserRepository userRepo;

    @GetMapping("/health")
    public Map<String, String> health() {
        return Map.of("status", "ok", "service", "user-management");
    }

    @PostMapping("/addUser")
    public User addUser(@RequestBody User user) {
        return userRepo.save(user);
    }

    @GetMapping("/getAllUser")
    public List<User> getAllUser() {
        return userRepo.findAll();
    }

    @GetMapping(path = "/getUser", params = "username")
    public User checkUsernameExist(@RequestParam String username) {
        return userRepo.checkUsernameExist(username);
    }

    @GetMapping(path = "/getUser", params = "userId")
    public Optional<User> getUserByUserId(@RequestParam String userId) {
        return userRepo.findById(userId);
    }

    @GetMapping(path = "/getUser", params = {"username", "password"})
    public User authenticateUser(@RequestParam String username, @RequestParam String password) {
        return userRepo.findEmployeeByUsernameAndPassword(username, password);
    }

    @PostMapping("/login")
    public User login(@RequestBody Map<String, String> credentials) {
        String username = credentials.getOrDefault("username", "");
        String password = credentials.getOrDefault("password", "");
        return userRepo.findEmployeeByUsernameAndPassword(username, password);
    }

    @DeleteMapping(path = "/deleteUser/{userId}")
    public void deleteUserById(@PathVariable String userId) {
        userRepo.deleteById(userId);
    }

    @PutMapping(path = "/updateUser")
    public User updateUser(@RequestBody User user) {
        return userRepo.save(user);
    }
}
