package com.example.OnlineVotingSystem.Service;



import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.OnlineVotingSystem.Entity.Candidate;
import com.example.OnlineVotingSystem.Entity.Election;
import com.example.OnlineVotingSystem.Repository.CandidateRepository;
import com.example.OnlineVotingSystem.Repository.ElectionRepository;

@Service
public class CandidateService {
	 @Autowired
	    CandidateRepository candidateRepo;

	    @Autowired
	    ElectionRepository electionRepo;

	    public void addCandidate(
	            Long electionId,
	            String candidateName,
	            String partyName,
	            String address,
	            String phone,
	            String imageName
	            
	    ) {

	        Candidate c = new Candidate();
	        c.setCandidateName(candidateName);
	        c.setPartyName(partyName);
	        c.setAddress(address);
	        c.setPhone(phone);
	        c.setImageName(imageName);
            
	        Election e = electionRepo.findById(electionId).get();
	        c.setElection(e);

	        candidateRepo.save(c);
	    }
	    
	    
	    
	    public List<Candidate> getCandidatesByElection(Long electionId) {
	        return candidateRepo.findByElectionId(electionId);
	    }
	    
	    
	    
}
