export interface Item {
  id: string;
  title: string;
  price: number;
  originalPrice?: number;
  description: string;
  location: string;
  images: string[];
  seller: User;
  tags: string[];
  status: 'selling' | 'sold' | 'audit' | 'reserved';
  postedTime: string;
  category: string;
  condition: string;
}

export interface User {
  id: string;
  name: string;
  avatar: string;
  verified: boolean;
  department?: string;
  year?: string;
  rating?: number;
  reviewCount?: number;
}

export interface Message {
  id: string;
  text: string;
  senderId: string;
  timestamp: string;
  isRead: boolean;
}

export interface Chat {
  id: string;
  participants: User[];
  lastMessage: Message;
  item?: Item;
  unreadCount: number;
}
