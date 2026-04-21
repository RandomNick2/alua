import { IsEmail, IsEnum, IsNotEmpty, MinLength } from 'class-validator';
import { Gender } from '../../../generated/prisma/enums';

export class CreateTeacherDto {
  @IsNotEmpty()
  fullName: string;

  @IsNotEmpty()
  phone: string;

  @IsEmail()
  email: string;

  @IsNotEmpty()
  subject: string;

  @IsNotEmpty()
  class: string;

  @IsEnum(Gender)
  gender: Gender;

  @MinLength(6)
  password: string;
}
