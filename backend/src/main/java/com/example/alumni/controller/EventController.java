
package com.example.alumni.controller;
import com.example.alumni.model.Event;
import com.example.alumni.repository.EventRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/events")
public class EventController {
  private final EventRepository repo;
  public EventController(EventRepository r){this.repo=r;}
  @GetMapping public List<Event> all(){return repo.findAll();}
}
