// Type definitions for the application
export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Message {
  id: string;
  content: string;
  timestamp: Date;
}
