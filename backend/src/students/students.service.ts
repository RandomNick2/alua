import { Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { CreateStudentDto } from './dto/create-student.dto';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateStudentDto) {
    const generatedPassword = '123456'; // временно
    // 1. создаём пользователя
    const user = await this.prisma.user.create({
      data: {
        email: dto.email,
        password: await bcrypt.hash(generatedPassword, 10),
        role: 'STUDENT',
      },
    });

    // 2. создаём студента
    return this.prisma.student.create({
      data: {
        fullName: dto.fullName,
        studentId: dto.studentId,
        department: dto.department,
        gender: dto.gender,
        userId: user.id,
        phone: dto.phone,
      },
    });
  }

  async findAll() {
    return this.prisma.student.findMany({
      include: {
        user: true,
      },
    });
  }
}
