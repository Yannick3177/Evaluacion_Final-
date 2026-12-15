package pe.aulaclara.estudiante;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface EstudianteRepository extends JpaRepository<Estudiante, Long> {
    boolean existsByCodigo(String codigo);
    boolean existsByDni(String dni);
    boolean existsByCorreoElectronico(String correoElectronico);
    Optional<Estudiante> findByCodigo(String codigo);
    Optional<Estudiante> findByDni(String dni);
    Optional<Estudiante> findByCorreoElectronico(String correoElectronico);
    boolean existsByCodigoAndIdNot(String codigo, Long id);
    boolean existsByDniAndIdNot(String dni, Long id);
    boolean existsByCorreoElectronicoAndIdNot(String correoElectronico, Long id);
}
