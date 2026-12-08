import { v4 as uuidv4 } from 'uuid';

export function generateFardNumber(): string {
  return `FRD-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`;
}

export function generateVerificationCode(): string {
  return uuidv4().split('-')[0].toUpperCase();
}

export function generateReceiptNumber(): string {
  return `RCP-${Math.floor(100000 + Math.random() * 900000)}`;
}

export function defaultFardValidityDate(days = 30): Date {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d;
}

