package net.se.lms.service;

import net.se.lms.dto.BorrowDto;
import java.util.List;

public interface BorrowService {
    BorrowDto borrowBook(Long userId, Long bookId);
    BorrowDto returnBook(Long borrowId);
    List<BorrowDto> getBorrowsByUser(Long userId);
    List<BorrowDto> getAllBorrows(); // cho admin
}
