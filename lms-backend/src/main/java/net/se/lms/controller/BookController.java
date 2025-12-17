package net.se.lms.controller;

import lombok.AllArgsConstructor;
import net.se.lms.dto.BookDto;
import net.se.lms.repository.UserRepository;
import net.se.lms.service.BookService;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.Set;

@CrossOrigin(origins = "http://localhost:3001", allowCredentials = "true")
@AllArgsConstructor
@RestController
@RequestMapping("/api/books")
public class BookController {
    BookService bookService;
    UserRepository userRepository;

    //Build add Book REST API
    @PostMapping
    public ResponseEntity<BookDto> createBook(@RequestBody BookDto bookDto) {
        BookDto savedBook = bookService.createBook(bookDto);
        return new ResponseEntity<>(savedBook, HttpStatus.CREATED);
    }

    //Build Get Book REST API
    @GetMapping("{id}")
    public ResponseEntity<?> getBookById(@PathVariable("id") Long bookId) {
        BookDto bookDto = bookService.getBookById(bookId);
        return ResponseEntity.ok(bookDto);
    }

    //Build Get All Book REST API
    @GetMapping
    public ResponseEntity<List<BookDto>> getAllBooks() {
        List<BookDto> books = bookService.getAllBooks();
        return ResponseEntity.ok(books);
    }

    //Build Update Book REST API
    @PutMapping("{id}")
    public ResponseEntity<?> updateBook(@PathVariable("id") Long bookId,
                                              @RequestBody BookDto updatedBook) {
        BookDto bookDto = bookService.updateBook(bookId, updatedBook);
        return ResponseEntity.ok(bookDto);
    }

    @DeleteMapping("{id}")
    public ResponseEntity<?> deleteBook(@PathVariable("id") Long bookId) {
        bookService.deleteBook(bookId);
        return ResponseEntity.ok("Book deleted successfully!.");
    }
}
