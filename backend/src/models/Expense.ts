import { Entity, PrimaryGeneratedColumn, Column, ManyToOne, JoinColumn } from "typeorm";
import { User } from "./User";

@Entity()
export class Expense {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  category: string;

  @Column("decimal")
  amount: number;

  @Column()
  date: Date;

  // ManyToOne relationship with User
  @ManyToOne(() => User, (user) => user.id)
  @JoinColumn({ name: "userId" }) // Explicitly define the foreign key
  user: User;
}
