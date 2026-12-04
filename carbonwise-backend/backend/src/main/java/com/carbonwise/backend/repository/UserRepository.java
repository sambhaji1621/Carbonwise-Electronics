package com.carbonwise.backend.repository;

import com.carbonwise.backend.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface UserRepository extends JpaRepository<User, UUID> {
    
    Optional<User> findByPhone(String phone);

    @Query("SELECT COALESCE(SUM(u.carbonCredits), 0) FROM User u")
    BigDecimal sumTotalCarbonCredits();
}