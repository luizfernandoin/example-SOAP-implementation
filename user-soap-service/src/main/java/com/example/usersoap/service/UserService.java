package com.example.usersoap.service;

import com.example.soap.users.*;

public interface UserService {

    CreateUserResponse createUser(CreateUserRequest request);

    GetUserResponse getUser(GetUserRequest request);

    GetAllUsersResponse getAllUsers(GetAllUsersRequest request);

    UpdateUserResponse updateUser(UpdateUserRequest request);

    DeleteUserResponse deleteUser(DeleteUserRequest request);
}