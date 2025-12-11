import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { executeQuery } from '../config/database';
import { User, UserRole, UserWithPassword } from '../types/models';
import { RegisterRequest, LoginRequest, JWTPayload } from '../types/auth';
import { createError } from '../middlewares/errorHandler';

const JWT_SECRET: string = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
const JWT_EXPIRES_IN: string = process.env.JWT_EXPIRES_IN || '7d';
const BCRYPT_SALT_ROUNDS: number = parseInt(process.env.BCRYPT_SALT_ROUNDS || '10', 10);

export class AuthService {
  /**
   * Hash password using bcrypt
   */
  static async hashPassword(password: string): Promise<string> {
    try {
      const salt = await bcrypt.genSalt(BCRYPT_SALT_ROUNDS);
      return await bcrypt.hash(password, salt);
    } catch (error) {
      throw createError('Failed to hash password', 500);
    }
  }

  /**
   * Compare password with hash
   */
  static async comparePassword(password: string, hash: string): Promise<boolean> {
    try {
      return await bcrypt.compare(password, hash);
    } catch (error) {
      throw createError('Failed to compare password', 500);
    }
  }

  /**
   * Generate JWT token
   */
  static generateToken(payload: JWTPayload): string {
    try {
      return jwt.sign(payload, JWT_SECRET, {
        expiresIn: JWT_EXPIRES_IN as string,
      } as jwt.SignOptions);
    } catch (error) {
      throw createError('Failed to generate token', 500);
    }
  }

  /**
   * Verify JWT token
   */
  static verifyToken(token: string): JWTPayload {
    try {
      return jwt.verify(token, JWT_SECRET) as JWTPayload;
    } catch (error: any) {
      if (error.name === 'TokenExpiredError') {
        throw createError('Token has expired', 401);
      }
      if (error.name === 'JsonWebTokenError') {
        throw createError('Invalid token', 401);
      }
      throw createError('Token verification failed', 401);
    }
  }

  /**
   * Find user by email (exact match)
   */
  static async findByEmailExact(email: string): Promise<UserWithPassword | null> {
    try {
      const query = 'SELECT * FROM users WHERE email = ?';
      const results = await executeQuery<UserWithPassword[]>(query, [email]);
      return results.length > 0 ? results[0] : null;
    } catch (error) {
      throw createError('Failed to find user', 500);
    }
  }

  /**
   * Register a new user
   */
  static async register(data: RegisterRequest): Promise<{ user: User; token: string }> {
    try {
      // Check if user already exists
      const existingUser = await this.findByEmailExact(data.email);
      if (existingUser) {
        throw createError('User with this email already exists', 409);
      }

      // Hash password
      const hashedPassword = await this.hashPassword(data.password);

      // Default role to Resident if not provided
      const role = data.role || UserRole.RESIDENT;

      // Validate role
      if (!Object.values(UserRole).includes(role)) {
        throw createError('Invalid user role', 400);
      }

      // Create user
      const query = `
        INSERT INTO users (name, role, contact_info, password, email)
        VALUES (?, ?, ?, ?, ?)
      `;
      const result = await executeQuery<any>(query, [
        data.name,
        role,
        data.contact_info,
        hashedPassword,
        data.email,
      ]);

      // Get created user (without password)
      const userQuery = 'SELECT id, name, email, role, contact_info, created_at FROM users WHERE id = ?';
      const userResults = await executeQuery<User[]>(userQuery, [result.insertId]);

      if (userResults.length === 0) {
        throw createError('Failed to create user', 500);
      }

      const user = userResults[0];

      // Generate token
      const token = this.generateToken({
        userId: user.id,
        role: user.role,
        email: data.email,
      });

      return { user, token };
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Registration failed', 500);
    }
  }

  /**
   * Login user
   */
  static async login(data: LoginRequest): Promise<{ user: User; token: string }> {
    try {
      // Find user by email
      const user = await this.findByEmailExact(data.email);
      if (!user) {
        throw createError('Invalid email or password', 401);
      }

      // Check if password exists
      if (!user.password) {
        throw createError('Invalid email or password', 401);
      }

      // Verify password
      const isPasswordValid = await this.comparePassword(data.password, user.password);
      if (!isPasswordValid) {
        throw createError('Invalid email or password', 401);
      }

      // Generate token
      const token = this.generateToken({
        userId: user.id,
        role: user.role,
        email: data.email,
      });

      // Return user without password
      const { password, ...userWithoutPassword } = user;

      return { user: userWithoutPassword, token };
    } catch (error: any) {
      if (error.statusCode) throw error;
      throw createError('Login failed', 500);
    }
  }
}

