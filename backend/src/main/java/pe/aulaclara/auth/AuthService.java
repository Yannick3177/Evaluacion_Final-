package pe.aulaclara.auth;

import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.web.server.ResponseStatusException;

@Service
public class AuthService {
    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final JwtService jwtService;

    public AuthService(UsuarioRepository usuarios, PasswordEncoder encoder, JwtService jwtService) {
        this.usuarios = usuarios;
        this.encoder = encoder;
        this.jwtService = jwtService;
    }

    public AuthDtos.TokenResponse registrar(AuthDtos.Credenciales datos) {
        String correo = datos.correo().trim().toLowerCase();
        if (usuarios.existsByCorreo(correo)) {
            throw new ResponseStatusException(HttpStatus.CONFLICT, "Ya existe una cuenta con ese correo");
        }
        usuarios.save(new Usuario(correo, encoder.encode(datos.password())));
        return new AuthDtos.TokenResponse(jwtService.crearToken(correo), "Bearer", correo);
    }

    public AuthDtos.TokenResponse iniciarSesion(AuthDtos.Credenciales datos) {
        String correo = datos.correo().trim().toLowerCase();
        Usuario usuario = usuarios.findByCorreo(correo)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos"));
        if (!encoder.matches(datos.password(), usuario.getPasswordHash())) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Correo o contraseña incorrectos");
        }
        return new AuthDtos.TokenResponse(jwtService.crearToken(correo), "Bearer", correo);
    }
}
