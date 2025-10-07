
package com.example.alumni.model;
import jakarta.persistence.*; import lombok.Data;
@Entity @Table(name="stories") @Data
public class Story {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
  private Long id;
  private String title;
  private String content;
  private String author;
  private boolean approved=false;
}
