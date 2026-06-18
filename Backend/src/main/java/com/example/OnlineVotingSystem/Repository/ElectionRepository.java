package com.example.OnlineVotingSystem.Repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import com.example.OnlineVotingSystem.Entity.Election;
@Repository
public interface ElectionRepository extends JpaRepository<Election,Long> {
	 List<Election> findByStatus(String status);
}
