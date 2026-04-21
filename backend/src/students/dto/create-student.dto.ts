import { IsEmail, IsEnum, IsNotEmpty } from 'class-validator';

export class CreateStudentDto {
  @IsEmail()
  email: string;

  @IsNotEmpty()
  fullName: string;

  @IsNotEmpty()
  phone: string;

  @IsNotEmpty()
  studentId: string;

  @IsNotEmpty()
  department: string;

  @IsEnum(['MALE', 'FEMALE'])
  gender: 'MALE' | 'FEMALE';
}
