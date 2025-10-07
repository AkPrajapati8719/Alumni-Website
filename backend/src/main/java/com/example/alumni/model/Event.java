
package com.example.alumni.model;
import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDate;
@Entity @Table(name="events") @Data
public class Event {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
  private Long id;
  private String title;
  private String description;
  private LocalDate date;
  private String location;
  private String category;
}
