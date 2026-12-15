package pe.aulaclara.estudiante;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public final class EstudianteDto {
    private EstudianteDto() { }
    public record Datos(
            @NotBlank @Size(max = 20) String codigo,
            @NotBlank @Pattern(regexp = "\\d{8}", message = "El DNI debe tener 8 dígitos") String dni,
            @NotBlank @Size(max = 80) String nombres,
            @NotBlank @Size(max = 80) String apellidos,
            @NotBlank @Email @Size(max = 160) String correoElectronico,
            @NotBlank @Size(max = 120) String carreraProfesional) { }

    public record Respuesta(Long id, String codigo, String dni, String nombres, String apellidos,
                            String correoElectronico, String carreraProfesional) {
        static Respuesta desde(Estudiante estudiante) {
            return new Respuesta(estudiante.getId(), estudiante.getCodigo(), estudiante.getDni(),
                    estudiante.getNombres(), estudiante.getApellidos(), estudiante.getCorreoElectronico(),
                    estudiante.getCarreraProfesional());
        }
    }
}
