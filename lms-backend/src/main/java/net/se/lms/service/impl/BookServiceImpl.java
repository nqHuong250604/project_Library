package net.se.lms.service.impl;

import lombok.AllArgsConstructor;
import net.se.lms.dto.BookDto;
import net.se.lms.entity.Book;
import net.se.lms.exception.ResourceNotFoundException;
import net.se.lms.mapper.BookMapper;
import net.se.lms.repository.BookRepository;
import net.se.lms.service.BookService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
@AllArgsConstructor
public class BookServiceImpl implements BookService {
    BookRepository bookRepository;

    @Override
    public BookDto createBook(BookDto bookDto) {
        Book book = BookMapper.mapToBook(bookDto);
        Book savedBook = bookRepository.save(book);

        return BookMapper.mapToBookDto(savedBook);
    }

    @Override
    public BookDto getBookById(Long bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Book is not exists with given id : " + bookId));

        return BookMapper.mapToBookDto(book);
    }

    @Override
    public List<BookDto> getAllBooks() {
        List<Book> books = bookRepository.findAll();

        return books.stream().map(book -> BookMapper.mapToBookDto(book))
                .collect(Collectors.toList());
    }

    @Override
    public BookDto updateBook(Long bookId, BookDto updateBook) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Book is not exists with given id : " + bookId));

        book.setTitle(updateBook.getTitle());
        book.setAuthor(updateBook.getAuthor());
        book.setGenre(updateBook.getGenre());
        book.setStock(updateBook.getStock());

        Book updateBooks = bookRepository.save(book);
        return BookMapper.mapToBookDto(updateBooks);
    }

    @Override
    public void deleteBook(Long bookId) {
        Book book = bookRepository.findById(bookId)
                .orElseThrow(() -> new ResourceNotFoundException("Book is not exists with given id : " + bookId));

        bookRepository.deleteById(bookId);
    }
}
