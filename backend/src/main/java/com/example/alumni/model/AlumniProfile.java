
package com.example.alumni.model;
import jakarta.persistence.*; import lombok.Data;
@Entity @Table(name="alumni_profiles") @Data
public class AlumniProfile {
  @Id @GeneratedValue(strategy=GenerationType.IDENTITY)
  private Long id;
  private String firstName;
  private String lastName;
  private String email;
  private String degree;
  private String graduationYear;
  private String industry;
  private String company;
  private String position;
}
