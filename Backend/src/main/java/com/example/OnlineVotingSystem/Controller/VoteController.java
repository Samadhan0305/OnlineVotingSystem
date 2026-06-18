package com.example.OnlineVotingSystem.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import com.example.OnlineVotingSystem.DTO.VoteCountDTO;
import com.example.OnlineVotingSystem.Service.VoteService;

@RestController
@CrossOrigin
public class VoteController {
	@Autowired
	VoteService   service;
	
	
	@PostMapping("/vote")
	public String vote(
			 @RequestParam  Long userId,
			 @RequestParam  Long candidateId
   ) {
		return service.vote(userId, candidateId);
		
	}
	
	
	
	
	@GetMapping("/results/{electionId}")
	public List<VoteCountDTO> results(@PathVariable Long electionId) {
	    return service.getResults(electionId);
	}

	@GetMapping("/winner/{electionId}")
	public VoteCountDTO winner(@PathVariable Long electionId) {
	    return service.getWinner(electionId);
	}
	
	
	
}
