import { Role } from '../../../generated/prisma/enums';

export class RegisterDto {
  email!: string;
  password!: string;
  role!: Role;
}
