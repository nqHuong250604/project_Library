package net.se.lms.service.impl;

import lombok.AllArgsConstructor;
import net.se.lms.dto.UserDto;
import net.se.lms.entity.Role;
import net.se.lms.entity.User;
import net.se.lms.exception.ResourceNotFoundException;
import net.se.lms.mapper.UserMapper;
import net.se.lms.repository.UserRepository;
import net.se.lms.service.UserService;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;


@Service
@AllArgsConstructor
public class UserServiceImpl implements UserService {
    UserRepository userRepository;
    UserMapper userMapper;

    @Override
    public List<UserDto> getAllUsers() {
        return userRepository.findAll()
                .stream()
                .map(userMapper::toDto)
                .collect(Collectors.toList());
    }

    @Override
    public UserDto getUserById(Long id) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));
        return userMapper.toDto(user);
    }

    @Override
    public UserDto createUser(UserDto userDto) {
        User user = userMapper.toEntity(userDto);
        userRepository.save(user);
        return userMapper.toDto(user);
    }

    @Override
    public UserDto updateUser(Long id, UserDto userDto) {
        User user = userRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with id: " + id));

        // Cập nhật thông tin cơ bản
        if (userDto.getUsername() != null) {
            user.setUsername(userDto.getUsername());
        }
        if (userDto.getEmail() != null) {
            user.setEmail(userDto.getEmail());
        }
        if (userDto.getPassword() != null) {
            user.setPassword(userDto.getPassword()); // nếu cần encode thì encode trước
        }

        // Cập nhật role (nếu có)
        if (userDto.getRoles() != null && !userDto.getRoles().isEmpty()) {
            user.setRoles(
                    userDto.getRoles()
                            .stream()
                            .map(role -> {
                                try {
                                    return Role.valueOf(role.toUpperCase());
                                } catch (IllegalArgumentException e) {
                                    throw new RuntimeException("Invalid role: " + role);
                                }
                            })
                            .collect(Collectors.toSet())
            );
        }

        User updatedUser = userRepository.save(user);
        return userMapper.toDto(updatedUser);
    }


    @Override
    public void deleteUser(Long id) {
        userRepository.deleteById(id);
    }
}
