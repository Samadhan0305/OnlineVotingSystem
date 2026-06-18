package com.example.OnlineVotingSystem.Service;

import java.util.Comparator;
import java.util.List;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import com.example.OnlineVotingSystem.DTO.VoteCountDTO;
import com.example.OnlineVotingSystem.Entity.Candidate;
import com.example.OnlineVotingSystem.Entity.Vote;
import com.example.OnlineVotingSystem.Repository.CandidateRepository;
import com.example.OnlineVotingSystem.Repository.VoteRepository;
import com.example.OnlineVotingSystem.Repository.UserRepository;
@Service public class VoteService { 
	@Autowired VoteRepository voteRepo;
	@Autowired CandidateRepository candidateRepo;
	@Autowired UserRepository userRepo; 
	public String vote(Long userId, Long candidateId) 
	{
		Candidate candidate = candidateRepo.findById(candidateId) .orElseThrow(() -> new RuntimeException("Candidate not found"));
		Long electionId = candidate.getElection().getId();
		if (voteRepo.existsByUserIdAndElectionId(userId, electionId)) 
		{
			return "You have already voted in this election"; 
			} Vote v = new Vote(); 
			v.setUserId(userId);
			v.setElectionId(electionId);
			v.setCandidate(candidate);
			voteRepo.save(v);
			return "Vote Cast Successfully";
			} 
	public List<VoteCountDTO> getResults(Long electionId) { 
		return voteRepo.countVotesByElection(electionId);
		} 
	public VoteCountDTO getWinner(Long electionId) { 
		return voteRepo.countVotesByElection(electionId) .stream() .max(Comparator.comparing(VoteCountDTO::getVoteCount)) .orElse(null); 
		}
	}
//@Service
//public class VoteService {
//
//    @Autowired
//    VoteRepository voteRepo;
//
//    @Autowired
//    CandidateRepository candidateRepo;
//
//    @Autowired
//    UserRepository userRepo;
//
//    public String vote(Long userId, Long candidateId) {
//
//        // 🔒 FETCH USER
//        var user = userRepo.findById(userId)
//                .orElseThrow(() -> new RuntimeException("User not found"));
//
//        // 🚫 BLOCK PENDING USER
//        if (!"APPROVED".equals(user.getStatus())) {
//            return "Voter is not approved yet";
//        }
//
//        // 🚫 BLOCK DOUBLE VOTE (USER LEVEL)
//        if (user.isHasVoted()) {
//            return "You have already voted";
//        }
//
//        Candidate candidate = candidateRepo.findById(candidateId)
//                .orElseThrow(() -> new RuntimeException("Candidate not found"));
//
//        Long electionId = candidate.getElection().getId();
//
//        // 🚫 BLOCK DOUBLE VOTE (ELECTION LEVEL)
//        if (voteRepo.existsByUserIdAndElectionId(userId, electionId)) {
//            return "You have already voted in this election";
//        }
//
//        Vote v = new Vote();
//        v.setUserId(userId);
//        v.setElectionId(electionId);
//        v.setCandidate(candidate);
//
//        voteRepo.save(v);
//
//        // ✅ MARK USER AS VOTED
//        user.setHasVoted(true);
//        userRepo.save(user);
//
//        return "Vote Cast Successfully";
//    }
//
//    public List<VoteCountDTO> getResults(Long electionId) {
//        return voteRepo.countVotesByElection(electionId);
//    }
//
//    public VoteCountDTO getWinner(Long electionId) {
//        return voteRepo.countVotesByElection(electionId)
//                .stream()
//                .max(Comparator.comparing(VoteCountDTO::getVoteCount))
//                .orElse(null);
//    }
//}
//
