package com.example.OnlineVotingSystem.Service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.OnlineVotingSystem.Entity.Admin;
import com.example.OnlineVotingSystem.Repository.AdminRepository;

@Service
public class AdminService {
	@Autowired
     AdminRepository adminRepository;

    public Admin login(String email, String password) {

        Admin admin = adminRepository.findByEmailAndPassword(email, password);

        if (admin == null) {
            throw new RuntimeException("Invalid Email or Password");
        }
        return admin;
    }
}
