package net.se.lms.service.impl;

import lombok.RequiredArgsConstructor;
import net.se.lms.dto.BorrowDto;
import net.se.lms.entity.Book;
import net.se.lms.entity.Borrow;
import net.se.lms.entity.User;
import net.se.lms.exception.ResourceNotFoundException;
import net.se.lms.repository.BookRepository;
import net.se.lms.repository.BorrowRepository;
import net.se.lms.repository.UserRepository;
import net.se.lms.service.BorrowService;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BorrowServiceImpl implements BorrowService {
    private final BorrowRepository borrowRepository;
    private final UserRepository userRepository;
    private final BookRepository bookRepository;

    @Override
    public BorrowDto borrowBook(Long userId, Long bookId) {
        User user = userRepository.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundException("User not found"));
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Book not found"));

        // ✅ Check user đã mượn sách này chưa mà chưa trả
        if (borrowRepository.existsByUserIdAndBookIdAndReturnedFalse(userId, bookId)) {
            throw new IllegalStateException("User has already borrowed this book and has not returned it yet.");
        }

        if (book.getStock() <= 0) {
            throw new IllegalStateException("Book is out of stock");
        }

        // Giảm stock
        book.setStock(book.getStock() - 1);
        bookRepository.save(book);

        Borrow borrow = Borrow.builder()
                .user(user)
                .book(book)
                .borrowDate(LocalDate.now())
                .dueDate(LocalDate.now().plusDays(14)) // hạn 14 ngày
                .returned(false)
                .build();

        Borrow saved = borrowRepository.save(borrow);
        return toDto(saved);
    }



    @Override
    public BorrowDto returnBook(Long borrowId) {
        Borrow borrow = borrowRepository.findById(borrowId)
                .orElseThrow(() -> new ResourceNotFoundException("Borrow record not found"));

        if (borrow.isReturned()) {
            throw new IllegalStateException("Book has already been returned");
        }

        borrow.setReturned(true);
        borrow.setReturnDate(LocalDate.now());

        Book book = borrow.getBook();
        book.setStock(book.getStock() + 1);
        bookRepository.save(book);

        return toDto(borrowRepository.save(borrow));
    }


    @Override
    public List<BorrowDto> getBorrowsByUser(Long userId) {
        return borrowRepository.findByUserId(userId)
                .stream().map(this::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public List<BorrowDto> getAllBorrows() {
        return borrowRepository.findAll()
                .stream().map(this::toDto)
                .collect(Collectors.toList());
    }

    private BorrowDto toDto(Borrow borrow) {
        BorrowDto dto = new BorrowDto();
        dto.setId(borrow.getId());
        dto.setUserId(borrow.getUser().getId());
        dto.setBookId(borrow.getBook().getId());
        dto.setBorrowDate(borrow.getBorrowDate());
        dto.setDueDate(borrow.getDueDate());
        dto.setReturnDate(borrow.getReturnDate());
        dto.setReturned(borrow.isReturned());
        return dto;
    }
}
