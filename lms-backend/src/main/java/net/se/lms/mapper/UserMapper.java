package net.se.lms.mapper;

import net.se.lms.dto.UserDto;
import net.se.lms.entity.Role;
import net.se.lms.entity.User;
import org.springframework.stereotype.Component;

import java.util.stream.Collectors;

@Component
public class UserMapper {

    public UserDto toDto(User user) {
        if (user == null) return null;
        UserDto dto = new UserDto();
        dto.setId(user.getId());
        dto.setUsername(user.getUsername());
        dto.setEmail(user.getEmail());
        dto.setRoles(user.getRoles().stream().map(Enum::name).collect(Collectors.toSet()));
        return dto;
    }

    public User toEntity(UserDto userDto) {
        if (userDto == null) return null;
        User user = new User();
        user.setId(userDto.getId());
        user.setUsername(userDto.getUsername());
        user.setEmail(userDto.getEmail());
        user.setPassword(userDto.getPassword()); // ✅ thêm dòng này
        user.setRoles(
                userDto.getRoles()
                        .stream()
                        .map(Role::valueOf)
                        .collect(Collectors.toSet())
        );
        return user;
    }

}
