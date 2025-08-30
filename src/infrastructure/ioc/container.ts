import 'reflect-metadata';
import { Container } from 'inversify';
import TYPES from './inversify.types';

// HTTP Clients
import HttpClient from '../http/HttpClient';

// Domain Repositories Interfaces
import type IUserRepository from '@/domains/authentication/domain/IUserRepository';
import type IOTPRepository from '@/domains/authentication/domain/IOTPRepository';

/**
 * Inversify IoC Container Configuration
 * Central dependency injection container following Clean Architecture principles
 */
const container = new Container();

// ===== HTTP CLIENTS =====
container.bind<HttpClient>(TYPES.HttpClient).to(HttpClient).inSingletonScope();

// ===== REPOSITORIES =====
// Note: Repository implementations will be bound here once they are created
// Example:
// container.bind<IUserRepository>(TYPES.IUserRepository).to(ClientUserRepository).inSingletonScope();
// container.bind<IOTPRepository>(TYPES.IOTPRepository).to(ClientOTPRepository).inSingletonScope();

// ===== USE CASES =====
// Note: Use cases will be bound here once they are created
// Example:
// container.bind<LoginUsecase>(TYPES.LoginUsecase).to(LoginUsecase).inSingletonScope();

/**
 * Helper function to get dependency from container
 * @param identifier - The dependency identifier
 * @returns The resolved dependency
 */
export function getDependency<T>(identifier: symbol): T {
  return container.get<T>(identifier);
}

/**
 * Helper function to check if dependency is bound
 * @param identifier - The dependency identifier
 * @returns true if dependency is bound
 */
export function isBound(identifier: symbol): boolean {
  return container.isBound(identifier);
}

/**
 * Helper function to bind a dependency
 * @param identifier - The dependency identifier
 * @param implementation - The implementation class
 * @param scope - The scope (singleton, transient, etc.)
 */
export function bindDependency<T>(
  identifier: symbol,
  implementation: new (...args: unknown[]) => T,
  scope: 'singleton' | 'transient' = 'singleton'
): void {
  const binding = container.bind<T>(identifier).to(implementation);
  
  if (scope === 'singleton') {
    binding.inSingletonScope();
  }
}

export default container;
