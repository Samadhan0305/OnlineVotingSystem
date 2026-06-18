package com.example.OnlineVotingSystem.Service;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.OnlineVotingSystem.Entity.User;
import com.example.OnlineVotingSystem.Repository.UserRepository;

@Service
public class UserService {
  @Autowired
   UserRepository repo;
  public String register(User user) {

      User existing = repo.findByEmail(user.getEmail());

      if (existing != null) {
          return "EMAIL_EXISTS";
      }

      repo.save(user);
      return "SUCCESS";
  }

  public User login(String email, String password) {
      return repo.findByEmailAndPassword(email, password);
  }
  

  
  
  public List<User> getAllVoters() {
	    return repo.findAll();
	}
  
  
  public void approveVoter(Long id) {
	    User user = repo.findById(id).orElseThrow();
	    user.setStatus("APPROVED");
	    repo.save(user);
	}
  
}
