package net.se.lms.repository;

import net.se.lms.entity.Borrow;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface BorrowRepository extends JpaRepository<Borrow, Long> {
    List<Borrow> findByUserId(Long userId);
    List<Borrow> findByBookId(Long bookId);
    boolean existsByUserIdAndBookIdAndReturnedFalse(Long userId, Long bookId);

}
