package com.example.OnlineVotingSystem.DTO;

public class VoteCountDTO {
	Long candidateId;
     String candidateName;
     String partyName;
     String imageName;
     Long voteCount;
	public VoteCountDTO(Long candidateId, String candidateName, String partyName, String imageName, Long voteCount) {
		super();
		this.candidateId = candidateId;
		this.candidateName = candidateName;
		this.partyName = partyName;
		this.imageName = imageName;
		this.voteCount = voteCount;
	}
	public VoteCountDTO() {
		super();
	}
	public Long getCandidateId() {
		return candidateId;
	}
	public void setCandidateId(Long candidateId) {
		this.candidateId = candidateId;
	}
	public String getCandidateName() {
		return candidateName;
	}
	public void setCandidateName(String candidateName) {
		this.candidateName = candidateName;
	}
	public String getPartyName() {
		return partyName;
	}
	public void setPartyName(String partyName) {
		this.partyName = partyName;
	}
	public String getImageName() {
		return imageName;
	}
	public void setImageName(String imageName) {
		this.imageName = imageName;
	}
	public Long getVoteCount() {
		return voteCount;
	}
	public void setVoteCount(Long voteCount) {
		this.voteCount = voteCount;
	}
     
     
}
