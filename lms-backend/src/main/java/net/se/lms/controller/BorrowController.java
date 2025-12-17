package net.se.lms.controller;

import lombok.RequiredArgsConstructor;
import net.se.lms.dto.BorrowDto;
import net.se.lms.service.BorrowService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/borrow")
@RequiredArgsConstructor
public class BorrowController {
    private final BorrowService borrowService;

    @PostMapping("/{userId}/{bookId}")
    public BorrowDto borrowBook(@PathVariable Long userId, @PathVariable Long bookId) {
        return borrowService.borrowBook(userId, bookId);
    }

    @PutMapping("/return/{borrowId}")
    public BorrowDto returnBook(@PathVariable Long borrowId) {
        return borrowService.returnBook(borrowId);
    }

    @GetMapping("/user/{userId}")
    public List<BorrowDto> getBorrowsByUser(@PathVariable Long userId) {
        return borrowService.getBorrowsByUser(userId);
    }

    @GetMapping
    public List<BorrowDto> getAllBorrows() {
        return borrowService.getAllBorrows();
    }
}

