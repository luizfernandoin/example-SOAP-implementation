package com.example.usersoap.service;

import com.example.soap.users.*;
import com.example.usersoap.model.Usuario;
import com.example.usersoap.repository.UsuarioRepository;
import org.springframework.stereotype.Service;

import java.util.List;


@Service
public class UserServiceImpl implements UserService {

    private final UsuarioRepository usuarioRepository;

    public UserServiceImpl(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    @Override
    public CreateUserResponse createUser(CreateUserRequest request) {
        if (usuarioRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email já cadastrado: " + request.getEmail());
        }

        Usuario usuario = new Usuario();
        usuario.setNome(request.getNome());
        usuario.setEmail(request.getEmail());
        usuario.setPassword(request.getPassword());

        Usuario usuarioSalvo = usuarioRepository.save(usuario);

        return convertToCreateUserResponse(usuarioSalvo);
    }

    @Override
    public GetUserResponse getUser(GetUserRequest request) {
        Usuario usuario = usuarioRepository.findById(request.getId())
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado: " + request.getId()));

        return convertToGetUserResponse(usuario);
    }

    @Override
    public GetAllUsersResponse getAllUsers(GetAllUsersRequest request) {
        List<Usuario> usuarios = usuarioRepository.findAll();

        GetAllUsersResponse response = new GetAllUsersResponse();
        response.getUsuarios().addAll(
                usuarios.stream()
                        .map(this::convertToUsuarioSOAP)
                        .toList()
        );

        return response;
    }

    @Override
    public UpdateUserResponse updateUser(UpdateUserRequest request) {
        Usuario usuario = usuarioRepository.findById(request.getId())
                .orElseThrow(() -> new RuntimeException("Usuário não encontrado: " + request.getId()));

        if (!usuario.getEmail().equals(request.getEmail()) &&
                usuarioRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email já está em uso: " + request.getEmail());
        }

        usuario.setNome(request.getNome());
        usuario.setEmail(request.getEmail());
        usuario.setPassword(request.getPassword());

        Usuario usuarioAtualizado = usuarioRepository.save(usuario);

        return convertToUpdateUserResponse(usuarioAtualizado);
    }

    @Override
    public DeleteUserResponse deleteUser(DeleteUserRequest request) {
        if (!usuarioRepository.existsById(request.getId())) {
            throw new RuntimeException("Usuário não encontrado: " + request.getId());
        }

        usuarioRepository.deleteById(request.getId());

        DeleteUserResponse response = new DeleteUserResponse();
        response.setStatus("SUCCESS");
        response.setMensagem("Usuário deletado com sucesso: " + request.getId());
        return response;
    }

    private CreateUserResponse convertToCreateUserResponse(Usuario usuario) {
        CreateUserResponse response = new CreateUserResponse();
        response.setUsuario(convertToUsuarioSOAP(usuario));
        return response;
    }

    private GetUserResponse convertToGetUserResponse(Usuario usuario) {
        GetUserResponse response = new GetUserResponse();
        response.setUsuario(convertToUsuarioSOAP(usuario));
        return response;
    }

    private UpdateUserResponse convertToUpdateUserResponse(Usuario usuario) {
        UpdateUserResponse response = new UpdateUserResponse();
        response.setUsuario(convertToUsuarioSOAP(usuario));
        return response;
    }

    private com.example.soap.users.Usuario convertToUsuarioSOAP(Usuario usuarioJPA) {
        com.example.soap.users.Usuario usuarioSOAP = new com.example.soap.users.Usuario();
        usuarioSOAP.setId(usuarioJPA.getId());
        usuarioSOAP.setNome(usuarioJPA.getNome());
        usuarioSOAP.setEmail(usuarioJPA.getEmail());
        usuarioSOAP.setPassword(usuarioJPA.getPassword());
        return usuarioSOAP;
    }
}