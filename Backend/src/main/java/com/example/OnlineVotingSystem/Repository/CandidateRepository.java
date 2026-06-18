package com.example.OnlineVotingSystem.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.OnlineVotingSystem.Entity.Candidate;
@Repository
public interface CandidateRepository extends JpaRepository<Candidate,Long> {
	List<Candidate> findByElectionId(Long electionId);
}
