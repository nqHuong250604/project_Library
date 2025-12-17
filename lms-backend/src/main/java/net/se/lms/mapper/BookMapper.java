package net.se.lms.mapper;

import net.se.lms.dto.BookDto;
import net.se.lms.entity.Book;

public class BookMapper {
    public static BookDto mapToBookDto(Book book) {
        return new BookDto(
                book.getId(),
                book.getTitle(),
                book.getAuthor(),
                book.getGenre(),
                book.getStock(),
                book.getImage()
        );
    }

    public static Book mapToBook(BookDto bookDto) {
        return new Book(
                bookDto.getId(),
                bookDto.getTitle(),
                bookDto.getAuthor(),
                bookDto.getGenre(),
                bookDto.getStock(),
                bookDto.getImage()
        );
    }
}
