import { Report } from "../reports/report.entity";
import { AfterInsert, AfterRemove, AfterUpdate, Column, Entity, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Role } from "./enums/role.enum";

@Entity()
export class User{

  @PrimaryGeneratedColumn()
  id!:number;

  @Column()
  email!: string;

  @Column()
  password!:string

  @Column({ default: false })
  admin!: boolean

  @Column({
  type: 'text',
  default: Role.User,
})
  role!: Role;

  @OneToMany(()=>Report, (report)=> report.user)
  reports!: Report[]

  @AfterInsert()
  logInsert(){
    console.log('Inserted User with id',this.id)
  }

  @AfterUpdate()
  logUpdate(){
    console.log('Updated User with id',this.id)
  }

  @AfterRemove()
  logRemove(){
    console.log('Removed user with id',this.id)
  }
}