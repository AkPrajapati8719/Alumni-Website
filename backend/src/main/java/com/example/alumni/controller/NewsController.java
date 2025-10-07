
package com.example.alumni.controller;
import com.example.alumni.model.News;
import com.example.alumni.repository.NewsRepository;
import org.springframework.web.bind.annotation.*;
import java.util.List;
@RestController @RequestMapping("/api/news")
public class NewsController {
  private final NewsRepository repo;
  public NewsController(NewsRepository r){this.repo=r;}
  @GetMapping public List<News> all(){return repo.findAll();}
}
