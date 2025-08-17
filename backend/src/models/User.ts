import { Entity, PrimaryGeneratedColumn, Column } from "typeorm";

@Entity()
export class User {
  @PrimaryGeneratedColumn()
  id!: number;  // TypeORM handles this field automatically

  @Column()
  email!: string;

  @Column()
  username!: string;

  @Column()
  password!: string;

  @Column({ default: true })
  isActive!: boolean;

  // Optional: A constructor can be used to initialize default values or required fields
  constructor(email: string, username: string, password: string) {
    this.email = email;
    this.username = username;
    this.password = password;
    this.isActive = true;  // Default value
  }
}
