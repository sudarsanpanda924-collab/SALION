export type Service = {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string | null;
  is_active?: boolean;
  created_at?: string;
};

export type Stylist = {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialization: string;
  image_url: string | null;
  is_active?: boolean;
  created_at?: string;
};

export type Testimonial = {
  id: string;
  client_name: string;
  rating: number;
  message: string;
  image_url: string | null;
  created_at?: string;
  service_used?: string;
};

export type Appointment = {
  id: string;
  full_name: string;
  phone: string;
  email: string;
  service: string;
  stylist: string;
  appointment_date: string;
  appointment_time: string;
  message: string | null;
  status: string;
  created_at: string;
};

export type Inquiry = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  message: string;
  created_at: string;
};

export type ActionState = {
  ok: boolean;
  message: string;
};
