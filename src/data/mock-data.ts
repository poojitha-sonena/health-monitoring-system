
// ===== PATIENT MOCK DATA =====

export const currentPatient = {
  id: "p1",
  name: "Alex Johnson",
  email: "alex@example.com",
  role: "patient" as const,
  avatar: "",
  age: 32,
  bloodGroup: "O+",
  healthScore: 87,
};

type HealthStatus = "normal" | "warning" | "danger";

export const healthMetrics = {
  heartRate: { value: 72, unit: "bpm", status: "normal" as HealthStatus, min: 60, max: 100 },
  bloodPressure: { value: "120/80" as string | number, unit: "mmHg", status: "normal" as HealthStatus, systolicMin: 90, systolicMax: 140 },
  spo2: { value: 98, unit: "%", status: "normal" as HealthStatus, min: 95, max: 100 },
  temperature: { value: 98.6, unit: "°F", status: "normal" as HealthStatus, min: 97, max: 99.5 },
};

export const weeklyHeartRate = [
  { day: "Mon", value: 72 },
  { day: "Tue", value: 75 },
  { day: "Wed", value: 68 },
  { day: "Thu", value: 80 },
  { day: "Fri", value: 74 },
  { day: "Sat", value: 69 },
  { day: "Sun", value: 72 },
];

export const healthHistory = [
  { id: "h1", date: "2026-02-12", heartRate: 72, bp: "120/80", spo2: 98, temp: 98.6 },
  { id: "h2", date: "2026-02-11", heartRate: 75, bp: "118/78", spo2: 97, temp: 98.4 },
  { id: "h3", date: "2026-02-10", heartRate: 80, bp: "125/82", spo2: 99, temp: 98.8 },
  { id: "h4", date: "2026-02-09", heartRate: 68, bp: "115/76", spo2: 98, temp: 98.5 },
];

// ===== DOCTORS =====

export const doctors = [
  { id: "d1", name: "Dr. Sarah Chen", specialty: "Cardiologist", rating: 4.9, available: true, avatar: "", patients: 45 },
  { id: "d2", name: "Dr. Michael Park", specialty: "General Physician", rating: 4.7, available: true, avatar: "", patients: 62 },
  { id: "d3", name: "Dr. Emily Rodriguez", specialty: "Pulmonologist", rating: 4.8, available: false, avatar: "", patients: 38 },
  { id: "d4", name: "Dr. James Wilson", specialty: "Neurologist", rating: 4.6, available: true, avatar: "", patients: 29 },
  { id: "d5", name: "Dr. Priya Sharma", specialty: "Dermatologist", rating: 4.9, available: true, avatar: "", patients: 51 },
];

export const specializations = ["All", "Cardiologist", "General Physician", "Pulmonologist", "Neurologist", "Dermatologist"];

// ===== APPOINTMENTS =====

export const appointments = [
  { id: "a1", doctorId: "d1", doctorName: "Dr. Sarah Chen", specialty: "Cardiologist", date: "2026-02-15", time: "10:00 AM", status: "upcoming" as const },
  { id: "a2", doctorId: "d2", doctorName: "Dr. Michael Park", specialty: "General Physician", date: "2026-02-18", time: "2:30 PM", status: "upcoming" as const },
  { id: "a3", doctorId: "d3", doctorName: "Dr. Emily Rodriguez", specialty: "Pulmonologist", date: "2026-02-10", time: "11:00 AM", status: "completed" as const },
];

// ===== REPORTS =====

export const reports = [
  { id: "r1", title: "Blood Test Report", date: "2026-02-08", type: "PDF", size: "2.4 MB" },
  { id: "r2", title: "Chest X-Ray", date: "2026-01-25", type: "Image", size: "5.1 MB" },
  { id: "r3", title: "ECG Report", date: "2026-01-15", type: "PDF", size: "1.8 MB" },
];

// ===== CHAT =====

export const chatConversations = [
  {
    id: "c1",
    doctorId: "d1",
    doctorName: "Dr. Sarah Chen",
    lastMessage: "Your heart rate looks good. Keep it up!",
    timestamp: "10:30 AM",
    unread: 2,
  },
  {
    id: "c2",
    doctorId: "d2",
    doctorName: "Dr. Michael Park",
    lastMessage: "Please take the prescribed medicine regularly.",
    timestamp: "Yesterday",
    unread: 0,
  },
];

export const chatMessages = [
  { id: "m1", senderId: "d1", text: "Hello Alex, how are you feeling today?", timestamp: "10:00 AM", isDoctor: true },
  { id: "m2", senderId: "p1", text: "Hi Dr. Chen! I've been feeling much better. My heart rate has been stable.", timestamp: "10:05 AM", isDoctor: false },
  { id: "m3", senderId: "d1", text: "That's great to hear! Keep monitoring your vitals daily.", timestamp: "10:15 AM", isDoctor: true },
  { id: "m4", senderId: "d1", text: "Your heart rate looks good. Keep it up!", timestamp: "10:30 AM", isDoctor: true },
];

// ===== MEDICINE REMINDERS =====

export const medicineReminders = [
  { id: "med1", name: "Aspirin", dosage: "100mg", time: "8:00 AM", frequency: "Daily" },
  { id: "med2", name: "Vitamin D", dosage: "1000 IU", time: "9:00 AM", frequency: "Daily" },
  { id: "med3", name: "Metformin", dosage: "500mg", time: "8:00 PM", frequency: "Daily" },
];

// ===== ADMIN STATS =====

export const adminStats = {
  totalUsers: 1248,
  activeDoctors: 45,
  appointmentsToday: 87,
  activeAlerts: 12,
  userGrowth: [
    { month: "Sep", users: 800 },
    { month: "Oct", users: 920 },
    { month: "Nov", users: 1050 },
    { month: "Dec", users: 1100 },
    { month: "Jan", users: 1180 },
    { month: "Feb", users: 1248 },
  ],
};

export const adminUsers = [
  { id: "u1", name: "Alex Johnson", email: "alex@example.com", role: "patient" as const, status: "active" as const, joined: "2025-11-15" },
  { id: "u2", name: "Dr. Sarah Chen", email: "sarah@example.com", role: "doctor" as const, status: "active" as const, joined: "2025-10-20" },
  { id: "u3", name: "Dr. Raj Patel", email: "raj@example.com", role: "doctor" as const, status: "pending" as const, joined: "2026-02-10" },
  { id: "u4", name: "Maria Garcia", email: "maria@example.com", role: "patient" as const, status: "active" as const, joined: "2026-01-05" },
  { id: "u5", name: "Dr. Lisa Wong", email: "lisa@example.com", role: "doctor" as const, status: "blocked" as const, joined: "2025-09-01" },
];

export const healthAlerts = [
  { id: "al1", patientName: "John Doe", metric: "Heart Rate", value: "120 bpm", severity: "high" as const, time: "5 min ago" },
  { id: "al2", patientName: "Jane Smith", metric: "SpO2", value: "89%", severity: "critical" as const, time: "12 min ago" },
  { id: "al3", patientName: "Bob Lee", metric: "Blood Pressure", value: "160/100", severity: "high" as const, time: "30 min ago" },
  { id: "al4", patientName: "Alice Brown", metric: "Temperature", value: "102.5°F", severity: "medium" as const, time: "1 hr ago" },
];

// ===== DOCTOR DASHBOARD =====

export const doctorPatients = [
  { id: "p1", name: "Alex Johnson", age: 32, lastVisit: "2026-02-10", status: "stable" as const, heartRate: 72, bp: "120/80" },
  { id: "p2", name: "Maria Garcia", age: 45, lastVisit: "2026-02-08", status: "warning" as const, heartRate: 95, bp: "145/92" },
  { id: "p3", name: "John Doe", age: 58, lastVisit: "2026-02-12", status: "critical" as const, heartRate: 110, bp: "160/100" },
  { id: "p4", name: "Lisa Park", age: 27, lastVisit: "2026-02-05", status: "stable" as const, heartRate: 68, bp: "115/75" },
];

export const prescriptions = [
  { id: "pr1", patientName: "Alex Johnson", medication: "Aspirin 100mg", dosage: "1 tablet daily", duration: "30 days", date: "2026-02-10" },
  { id: "pr2", patientName: "Maria Garcia", medication: "Lisinopril 10mg", dosage: "1 tablet daily", duration: "90 days", date: "2026-02-08" },
];

// ===== UTILS =====

export function generateRandomVitals() {
  return {
    heartRate: Math.floor(Math.random() * (100 - 60) + 60),
    bloodPressure: `${Math.floor(Math.random() * (140 - 100) + 100)}/${Math.floor(Math.random() * (90 - 60) + 60)}`,
    spo2: Math.floor(Math.random() * (100 - 94) + 94),
    temperature: +(Math.random() * (100 - 97) + 97).toFixed(1),
  };
}

export function getHealthStatus(metric: string, value: number): "normal" | "warning" | "danger" {
  switch (metric) {
    case "heartRate":
      if (value < 60 || value > 100) return value < 50 || value > 120 ? "danger" : "warning";
      return "normal";
    case "spo2":
      if (value < 95) return value < 90 ? "danger" : "warning";
      return "normal";
    case "temperature":
      if (value > 99.5 || value < 97) return value > 101 || value < 96 ? "danger" : "warning";
      return "normal";
    default:
      return "normal";
  }
}
