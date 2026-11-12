/**
 * Ponto único de acesso aos serviços.
 * Troque USE_MOCK_API em src/constants/config.ts para alternar entre
 * o backend mockado (AsyncStorage) e a API real.
 */
import { USE_MOCK_API } from '@/constants/config';
import { httpAuthService, httpNotificationService, httpReportService } from './http';
import { mockAuthService } from './mock/authService';
import { mockNotificationService } from './mock/notificationService';
import { mockReportService } from './mock/reportService';

export const authService = USE_MOCK_API ? mockAuthService : httpAuthService;
export const reportService = USE_MOCK_API ? mockReportService : httpReportService;
export const notificationService = USE_MOCK_API ? mockNotificationService : httpNotificationService;

export { ServiceError } from './types';
export { resetDatabase } from './mock/db';
