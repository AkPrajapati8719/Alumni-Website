
package com.example.alumni.controller;
import com.example.alumni.model.AlumniProfile;
import com.example.alumni.repository.AlumniRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/alumni")
public class AlumniController {
  private final AlumniRepository repo;
  public AlumniController(AlumniRepository r){this.repo=r;}
  @GetMapping public List<AlumniProfile> all(){return repo.findAll();}
}
