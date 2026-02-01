import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { UserRole } from '../users/entities/user.entity';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    if (!requiredRoles) {
      return true;
    }
    const request = context.switchToHttp().getRequest();
    const user = request.user;
    console.log('DEBUG RolesGuard requiredRoles:', requiredRoles);
    console.log('DEBUG RolesGuard user:', user);
    
    if (!user || !user.role) {
      console.log('DEBUG RolesGuard: User or role missing in request');
      return false;
    }

    const hasRole = requiredRoles.some((role) => user.role === role);
    console.log('DEBUG RolesGuard: User has role?', hasRole);
    return hasRole;
  }
}
