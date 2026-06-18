package com.example.OnlineVotingSystem.Service;

import java.time.LocalDate;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.OnlineVotingSystem.Entity.Election;
import com.example.OnlineVotingSystem.Repository.ElectionRepository;

@Service

public class ElectionService {
   @Autowired
   ElectionRepository repo;
   public Election addElection(Election election) {
	   election.setStatus("ACTIVE");
	   return repo.save(election);
   }
   
// fetch only active elections
   public List<Election> getActiveElections() {

       List<Election> elections = repo.findAll();

       for (Election e : elections) {
    	   if (e.getEndDate() != null &&
                   e.getEndDate().isBefore(LocalDate.now())) {
               e.setStatus("CLOSED");
               repo.save(e);
           }
       }

       return repo.findByStatus("ACTIVE");
   }
  
}
