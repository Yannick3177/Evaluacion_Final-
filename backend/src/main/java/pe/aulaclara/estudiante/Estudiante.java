package pe.aulaclara.estudiante;

import jakarta.persistence.*;

@Entity
@Table(name = "estudiantes", uniqueConstraints = {
        @UniqueConstraint(name = "uk_estudiante_codigo", columnNames = "codigo"),
        @UniqueConstraint(name = "uk_estudiante_dni", columnNames = "dni"),
        @UniqueConstraint(name = "uk_estudiante_correo", columnNames = "correo_electronico")
})
public class Estudiante {
    @Id @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(nullable = false, length = 20) private String codigo;
    @Column(nullable = false, length = 8) private String dni;
    @Column(nullable = false, length = 80) private String nombres;
    @Column(nullable = false, length = 80) private String apellidos;
    @Column(name = "correo_electronico", nullable = false, length = 160) private String correoElectronico;
    @Column(name = "carrera_profesional", nullable = false, length = 120) private String carreraProfesional;

    protected Estudiante() { }
    public Estudiante(String codigo, String dni, String nombres, String apellidos,
                      String correoElectronico, String carreraProfesional) {
        this.codigo = codigo;
        this.dni = dni;
        this.nombres = nombres;
        this.apellidos = apellidos;
        this.correoElectronico = correoElectronico;
        this.carreraProfesional = carreraProfesional;
    }
    public Long getId() { return id; }
    public String getCodigo() { return codigo; }
    public String getDni() { return dni; }
    public String getNombres() { return nombres; }
    public String getApellidos() { return apellidos; }
    public String getCorreoElectronico() { return correoElectronico; }
    public String getCarreraProfesional() { return carreraProfesional; }
    public void actualizar(EstudianteDto.Datos datos) {
        codigo = datos.codigo().trim();
        dni = datos.dni().trim();
        nombres = datos.nombres().trim();
        apellidos = datos.apellidos().trim();
        correoElectronico = datos.correoElectronico().trim().toLowerCase();
        carreraProfesional = datos.carreraProfesional().trim();
    }
}
