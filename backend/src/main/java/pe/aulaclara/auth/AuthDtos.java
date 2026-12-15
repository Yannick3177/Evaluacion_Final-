package pe.aulaclara.auth;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public final class AuthDtos {
    private AuthDtos() { }

    public record Credenciales(
            @NotBlank @Email @Size(max = 160) String correo,
            @NotBlank @Size(min = 8, max = 72) String password) { }

    public record TokenResponse(String token, String tipo, String correo) { }
}
