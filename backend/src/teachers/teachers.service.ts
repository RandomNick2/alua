import { BadRequestException, Injectable } from '@nestjs/common';
import * as bcrypt from 'bcrypt';
import { Gender } from '../../generated/prisma/enums';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTeacherDto } from './dto/create-teacher.dto';

@Injectable()
export class TeachersService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateTeacherDto) {
    // проверка уникальности email
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });
    if (existingUser) {
      throw new BadRequestException('User with this email already exists');
    }

    const hashedPassword = await bcrypt.hash(dto.password, 10);

    return this.prisma.user.create({
      data: {
        email: dto.email,
        password: hashedPassword,
        role: 'TEACHER',
        teacher: {
          create: {
            fullName: dto.fullName,
            email: dto.email,
            subject: dto.subject,
            class: dto.class,
            gender: dto.gender as Gender,
            phone: dto.phone,
          },
        },
      },
      include: {
        teacher: true, // чтобы сразу возвращать данные учителя
      },
    });
  }

  async findAll() {
    return this.prisma.teacher.findMany({
      include: {
        user: true, // чтобы был доступ к email
      },
    });
  }
}
