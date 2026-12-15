package pe.aulaclara.estudiante;

import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@Service
@Transactional
public class EstudianteService {
    private final EstudianteRepository estudiantes;
    public EstudianteService(EstudianteRepository estudiantes) { this.estudiantes = estudiantes; }

    @Transactional(readOnly = true)
    public List<EstudianteDto.Respuesta> listar() {
        return estudiantes.findAll().stream().map(EstudianteDto.Respuesta::desde).toList();
    }

    public EstudianteDto.Respuesta crear(EstudianteDto.Datos datos) {
        validarUnicos(datos, null);
        return EstudianteDto.Respuesta.desde(estudiantes.save(new Estudiante(
                datos.codigo().trim(), datos.dni().trim(), datos.nombres().trim(), datos.apellidos().trim(),
                datos.correoElectronico().trim().toLowerCase(), datos.carreraProfesional().trim())));
    }

    public EstudianteDto.Respuesta actualizar(Long id, EstudianteDto.Datos datos) {
        Estudiante estudiante = buscar(id);
        validarUnicos(datos, id);
        estudiante.actualizar(datos);
        return EstudianteDto.Respuesta.desde(estudiantes.save(estudiante));
    }

    public void eliminar(Long id) {
        estudiantes.delete(buscar(id));
    }

    private Estudiante buscar(Long id) {
        return estudiantes.findById(id).orElseThrow(() ->
                new ResponseStatusException(HttpStatus.NOT_FOUND, "No se encontró el estudiante"));
    }

    private void validarUnicos(EstudianteDto.Datos datos, Long id) {
        boolean codigoOcupado = id == null ? estudiantes.existsByCodigo(datos.codigo().trim())
                : estudiantes.existsByCodigoAndIdNot(datos.codigo().trim(), id);
        boolean dniOcupado = id == null ? estudiantes.existsByDni(datos.dni().trim())
                : estudiantes.existsByDniAndIdNot(datos.dni().trim(), id);
        String correo = datos.correoElectronico().trim().toLowerCase();
        boolean correoOcupado = id == null ? estudiantes.existsByCorreoElectronico(correo)
                : estudiantes.existsByCorreoElectronicoAndIdNot(correo, id);
        if (codigoOcupado || dniOcupado || correoOcupado) {
            throw new ResponseStatusException(HttpStatus.CONFLICT,
                    "El código, DNI o correo ya está registrado en otro estudiante");
        }
    }
}
