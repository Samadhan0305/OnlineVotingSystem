package com.example.OnlineVotingSystem.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RestController;

import com.example.OnlineVotingSystem.Entity.Election;
import com.example.OnlineVotingSystem.Service.ElectionService;

@RestController
@CrossOrigin
public class ElectionController {

	@Autowired
	ElectionService service;
	@PostMapping("/addElection")
	public Election addElection(@RequestBody Election election) {
		return service.addElection(election);
	}
	
	@GetMapping("/elections")
    public List<Election> getElections() {
        return service.getActiveElections();
    }
	
}
