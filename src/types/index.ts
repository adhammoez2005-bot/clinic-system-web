export interface Doctor {
  id: string;
  name: string;
  specialty: string;
  location: string;
  rating: number;
  experience: string;
  bio: string;
  status?: 'متاح' | 'مشغول' | string;
}

export interface Patient {
  id: string;
  name: string;
  age: number;
  lastVisit: string;
  status?: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  price?: string;
  availability?: string;
}

export interface Appointment {
  id: string;
  patient: string;
  service: string;
  doctor: string;
  date: string;
  time: string;
  status: string;
}

export interface QueueItem {
  id: string;
  name: string;
  reason: string;
  position: number;
}

export interface Review {
  id: string;
  name: string;
  message: string;
  rating: number;
}

export interface Message {
  id: string;
  from: string;
  subject: string;
  time: string;
}

export interface Setting {
  id: string;
  label: string;
  value: boolean;
}

export interface AdminStat {
  label: string;
  value: string | number;
  color: string;
}

export interface Notification {
  id: string;
  title: string;
  description: string;
  time: string;
  unread: boolean;
}

export interface BreadcrumbItem {
  label: string;
  href?: string;
}
