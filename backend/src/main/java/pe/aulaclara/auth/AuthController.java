package pe.aulaclara.auth;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {
    private final AuthService authService;
    public AuthController(AuthService authService) { this.authService = authService; }

    @PostMapping("/register")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthDtos.TokenResponse registrar(@Valid @RequestBody AuthDtos.Credenciales datos) {
        return authService.registrar(datos);
    }

    @PostMapping("/login")
    public AuthDtos.TokenResponse iniciarSesion(@Valid @RequestBody AuthDtos.Credenciales datos) {
        return authService.iniciarSesion(datos);
    }
}
