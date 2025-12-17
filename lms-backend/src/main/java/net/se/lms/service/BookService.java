package net.se.lms.service;

import net.se.lms.dto.BookDto;

import java.util.List;

public interface BookService {
    BookDto createBook(BookDto book);

    BookDto getBookById(Long bookId);

    List<BookDto> getAllBooks();

    BookDto updateBook(Long bookId, BookDto updateBook);

    void deleteBook(Long bookId);
}
