package com.example.OnlineVotingSystem.Controller;

import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.CrossOrigin;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

import com.example.OnlineVotingSystem.Entity.Candidate;
import com.example.OnlineVotingSystem.Service.CandidateService;

@RestController
@CrossOrigin
public class CandidateController {
    
	@Autowired
    CandidateService service;

    @PostMapping("/candidates")
    public String addCandidate(
            @RequestParam Long electionId,
            @RequestParam String candidateName,
            @RequestParam String partyName,
            @RequestParam String address,
            @RequestParam String phone,
            @RequestParam MultipartFile image
            
    ) {

        service.addCandidate(
            electionId,
            candidateName,
            partyName,
            address,
            phone,
            image.getOriginalFilename()
        );

        return "Candidate Added Successfully";
    }
    
    
    @GetMapping("/candidates/election/{electionId}")
    public List<Candidate> getCandidatesByElection(
            @PathVariable Long electionId
    ) {
        return service.getCandidatesByElection(electionId);
    }

}
