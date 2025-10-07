
package com.example.alumni.model;
import jakarta.persistence.*; import lombok.Data;
import java.time.LocalDate;
@Entity @Table(name="news") @Data
public class News {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
  private Long id;
  private String title;
  private String summary;
  private String image;
  private LocalDate date;
}
