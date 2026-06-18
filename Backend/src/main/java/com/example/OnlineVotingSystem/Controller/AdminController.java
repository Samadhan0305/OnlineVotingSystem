package com.example.OnlineVotingSystem.Controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.OnlineVotingSystem.Entity.Admin;
import com.example.OnlineVotingSystem.Service.AdminService;

@RestController
@CrossOrigin
public class AdminController {
	 @Autowired
	     AdminService adminService;

	    @PostMapping("/Login")
	    public Admin adminLogin(@RequestBody Admin admin) {
	        return adminService.login(admin.getEmail(), admin.getPassword());
	    }
	
}
