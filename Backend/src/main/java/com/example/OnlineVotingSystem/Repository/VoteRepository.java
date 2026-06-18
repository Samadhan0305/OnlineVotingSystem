package com.example.OnlineVotingSystem.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import com.example.OnlineVotingSystem.DTO.VoteCountDTO;
import com.example.OnlineVotingSystem.Entity.Vote;

@Repository
public interface VoteRepository extends JpaRepository<Vote,Long> {
	 // check if user already voted
	boolean existsByUserIdAndElectionId(Long userId, Long electionId);
	
	
	
	
	@Query("""
			SELECT new com.example.OnlineVotingSystem.DTO.VoteCountDTO(
			    c.id, c.candidateName, c.partyName, c.imageName, COUNT(v.id)
			)
			FROM Vote v
			JOIN v.candidate c
			WHERE v.electionId = :electionId
			GROUP BY c.id, c.candidateName, c.partyName, c.imageName
			""")
			List<VoteCountDTO> countVotesByElection(@Param("electionId") Long electionId);
}
