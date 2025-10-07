
package com.example.alumni.controller;
import com.example.alumni.model.Story;
import com.example.alumni.repository.StoryRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/stories")
public class StoryController {
  private final StoryRepository repo;
  public StoryController(StoryRepository r){this.repo=r;}
  @GetMapping public List<Story> all(){return repo.findAll();}
  @PostMapping public Story submit(@RequestBody Story s){return repo.save(s);}
}
