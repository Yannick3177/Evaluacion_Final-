package pe.aulaclara.estudiante;

import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/students")
public class EstudianteController {
    private final EstudianteService service;
    public EstudianteController(EstudianteService service) { this.service = service; }

    @GetMapping
    public List<EstudianteDto.Respuesta> listar() { return service.listar(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public EstudianteDto.Respuesta crear(@Valid @RequestBody EstudianteDto.Datos datos) {
        return service.crear(datos);
    }

    @PutMapping("/{id}")
    public EstudianteDto.Respuesta actualizar(@PathVariable Long id, @Valid @RequestBody EstudianteDto.Datos datos) {
        return service.actualizar(id, datos);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) { service.eliminar(id); }
}
