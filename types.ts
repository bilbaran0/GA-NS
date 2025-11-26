
export enum Tab {
  HOME = 'HOME',
  TASKS = 'TASKS', // Deprecated as global tab, kept for type safety if needed internally
  STORE = 'STORE', // Deprecated as global tab
  PROFILE = 'PROFILE',
  NOTIFICATIONS = 'NOTIFICATIONS'
}

export enum VerificationStatus {
  PENDING = 'PENDING',
  APPROVED = 'APPROVED',
  REJECTED = 'REJECTED'
}

export interface Channel {
  id: string;
  name: string;
  icon: string;
  type: 'COUPLE' | 'HOUSEHOLD';
  inviteCode: string; // 6-character unique code
  members: string[]; // User IDs
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  stars: number;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  stars: number;
  icon: string;
  channelType: 'ALL' | 'COUPLE' | 'HOUSEHOLD';
  channelId?: string; // Added for strict channel isolation
}

export interface Comment {
  id: string;
  userId: string;
  text: string;
  timestamp: number;
}

export interface FeedItem {
  id: string;
  taskId: string;
  channelId: string;
  userId: string;
  taskTitle: string;
  imageUrl?: string;
  emoji?: string;
  type?: 'TASK' | 'REWARD';
  timestamp: number;
  status: VerificationStatus;
  likes: string[]; // Array of User IDs who liked
  comments: Comment[];
}

export interface Reward {
  id: string;
  title: string;
  cost: number;
  emoji: string;
  description: string;
  channelType: 'ALL' | 'COUPLE' | 'HOUSEHOLD';
  channelId?: string; // Added for strict channel isolation
}

export interface Notification {
  id: string;
  message: string;
  type: 'success' | 'info' | 'error';
}

export type TimeRange = 'WEEK' | 'MONTH' | 'YEAR';
