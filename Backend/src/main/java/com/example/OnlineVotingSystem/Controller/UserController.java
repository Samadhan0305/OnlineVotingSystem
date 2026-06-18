package com.example.OnlineVotingSystem.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.OnlineVotingSystem.Entity.User;
import com.example.OnlineVotingSystem.Service.UserService;

@RestController
@CrossOrigin
public class UserController {
@Autowired
UserService service;
@PostMapping("/register")
public String register(@RequestBody User user) {
    return service.register(user);
}

@PostMapping("/login")
public User login(@RequestBody User user) {
    return service.login(user.getEmail(), user.getPassword());
}



@GetMapping("/voters")
public List<User> getAllVoters() {
    return service.getAllVoters();
}

@PutMapping("/approve/{id}")
public void approveVoter(@PathVariable Long id) {
    service.approveVoter(id);
}
}
