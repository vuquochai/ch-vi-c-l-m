/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Job {
  id: string;
  title: string;
  company: string;
  logo: string;
  location: string;
  salary: string;
  type: string;
  workMode: string;
  isBookmarked?: boolean;
  isRecent?: boolean;
}

export interface Notification {
  id: string;
  title: string;
  content: string;
  time: string;
  type: 'success' | 'work' | 'alert' | 'view' | 'news';
  isRead: boolean;
  dateGroup: 'Hôm nay' | 'Hôm qua';
}

export interface AppUser {
  id: string;
  name: string;
  email: string;
  avatar?: string;
}

export interface Application {
  id: string;
  jobId: string;
  userId: string;
  status: string;
  appliedAt: string;
  title?: string;
  company?: string;
  logo?: string;
}

export type Screen = 'home' | 'job-detail' | 'profile' | 'notifications' | 'auth';
