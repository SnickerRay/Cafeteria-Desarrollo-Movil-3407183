// ============================================
// AUTH SERVICE — DummyJSON
// ============================================
import axios from 'axios';
import { api } from './api';
import type {
  AuthResponse,
  AuthTokens,
  LoginCredentials,
  RegisterData,
  RegisterResponse,
} from '../types';

const BASE_URL = 'https://dummyjson.com';

/** Login real contra DummyJSON. Se usa axios directo para no enviar un token viejo. */
export async function login(credentials: LoginCredentials): Promise<AuthResponse> {
  const { data } = await axios.post<AuthResponse>(`${BASE_URL}/auth/login`, {
    username: credentials.username.trim(),
    password: credentials.password,
    expiresInMins: 30,
  });
  return data;
}

/**
 * DummyJSON simula la creación de usuarios, pero no persiste el registro ni
 * permite iniciar sesión con el usuario creado. Por eso no genera tokens.
 */
export async function register(input: RegisterData): Promise<RegisterResponse> {
  const { data } = await axios.post<RegisterResponse>(`${BASE_URL}/users/add`, {
    username: input.username.trim(),
    email: input.email.trim().toLowerCase(),
    password: input.password,
    firstName: input.firstName ?? input.username,
    lastName: input.lastName ?? '',
  });
  return data;
}

/** Renueva ambos tokens. Se usa axios directo para evitar el interceptor 401. */
export async function refreshTokens(refreshToken: string): Promise<AuthTokens> {
  const { data } = await axios.post<AuthTokens>(`${BASE_URL}/auth/refresh`, {
    refreshToken,
    expiresInMins: 30,
  });
  return data;
}

/** Obtiene el perfil protegido; api agrega el access token automáticamente. */
export async function getProfile(): Promise<AuthResponse> {
  const { data } = await api.get<AuthResponse>('/auth/me');
  return data;
}
