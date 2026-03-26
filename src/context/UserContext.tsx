'use client';

import React, { createContext, useContext, useState } from 'react';

export type BookingStatus = 'Pending' | 'Sample Collected' | 'In Lab' | 'Completed' | 'Cancelled';

export interface Booking {
  id: string;
  service: string;
  date: string;
  time: string;
  status: BookingStatus;
  patientName: string;
  address: string;
  reportName?: string;
  reportUrl?: string;
}

export interface Address {
  id: string;
  type: string;
  street: string;
  city: string;
  isPrimary: boolean;
}

export interface Order {
  id: string;
  name: string;
  date: string;
  status: 'Reviewing' | 'En Route' | 'Delivered' | 'Out for Delivery';
  patientName: string;
  address: string;
}

export interface UserProfile {
  name: string;
  bloodGroup: string;
  allergies: string[];
  emergencyContactName: string;
  emergencyContactPhone: string;
}

export interface TestItem {
  name: string;
  desc: string;
}

export interface TestCategory {
  name: string;
  tests: TestItem[];
}

interface UserContextType {
  isLoggedIn: boolean;
  isAdmin: boolean;
  login: () => void;
  loginAsAdmin: () => void;
  logout: () => void;
  
  profile: UserProfile;
  updateProfile: (profile: Partial<UserProfile>) => void;
  
  bookings: Booking[];
  addBooking: (booking: Omit<Booking, 'id' | 'status'>) => void;
  cancelBooking: (id: string) => void;
  updateBookingStatus: (id: string, status: BookingStatus) => void;
  attachReportToBooking: (id: string, reportName: string, reportUrl: string) => void;
  
  addresses: Address[];
  addAddress: (address: Omit<Address, 'id'>) => void;
  deleteAddress: (id: string) => void;
  
  orders: Order[];
  addOrder: (name: string, patientName: string, address: string) => void;
  updateOrderStatus: (id: string, status: Order['status']) => void;

  catalog: TestCategory[];
  setCatalog: (c: TestCategory[]) => void;
}

const defaultProfile: UserProfile = {
  name: 'Johnathan Doe',
  bloodGroup: 'O Positive (O+)',
  allergies: ['Penicillin', 'Peanuts'],
  emergencyContactName: 'Jane Doe (Wife)',
  emergencyContactPhone: '+1 (555) 123-4567',
};

// Base64 string for dummy PDF
const dummyPdfBase64 = "data:application/pdf;base64,JVBERi0xLjcKCjEgMCBvYmogICUgZW50cnkgcG9pbnQKPDwKICAvVHlwZSAvQ2F0YWxvZwogIC9QYWdlcyAyIDAgUgo+PgplbmRvYmoKCjIgMCBvYmoKPDwKICAvVHlwZSAvUGFnZXMKICAvTWVkaWFCb3ggWyAwIDAgMjAwIDIwMCBdCiAgL0NvdW50IDEKICAvS2lkcyBbIDMgMCBSIF0KPj4KZW5kb2JqCgozIDAgb2JqCjw8CiAgL1R5cGUgL1BhZ2UKICAvUGFyZW50IDIgMCBSCiAgL1Jlc291cmNlcyA8PAogICAgL0ZvbnQgPDwKICAgICAgL0YxIDQgMCBSCj4+CiAgPj4KICAvQ29udGVudHMgNSAwIFIKPj4KZW5kb2JqCgo0IDAgb2JqCjw8CiAgL1R5cGUgL0ZvbnQKICAvU3VidHlwZSAvVHlwZTEKICAvQmFzZUZvbnQgL1RpbWVzLVJvbWFuCj4+CmVuZG9iagoKNSAwIG9iago8PAogIC9MZW5ndGggMjIKPj4Kc3RyZWFtCkJUCjcwIDUwIFRECi9GMSAxMiBUZgooSGVsbG8sIHdvcmxkISkgVGoKRVQKZW5kc3RyZWFtCmVuZG9iagoKeHJlZgowIDYKMDAwMDAwMDAwMCA2NTUzNSBmIAowMDAwMDAwMDEwIDAwMDAwIG4gCjAwMDAwMDAwNjcgMDAwMDAgbiAKMDAwMDAwMDE1NSAwMDAwMCBuIAowMDAwMDAwMjYzIDAwMDAwIG4gCjAwMDAwMDAzNTEgMDAwMDAgbiAKdHJhaWxlcgo8PAogIC9TaXplIDYKICAvUm9vdCAxIDAgUgo+PgpzdGFydHhyZWYKNDI0CiUlRU9GCg==";

const defaultBookings: Booking[] = [
  { id: 'bk9081', service: 'Lipid Profile', date: 'Tomorrow', time: '8:00 AM - 11:00 AM', status: 'Pending', patientName: 'Emma Stone', address: '142 Hollywood Blvd, Apt 7, Los Angeles, CA 90028' },
  { id: 'bk9082', service: 'Cardiac Markers', date: 'Today', time: '11:00 AM - 2:00 PM', status: 'Sample Collected', patientName: 'Bruce Wayne', address: '1007 Mountain Drive, Gotham, NJ 07001' },
  { id: 'bk9083', service: 'Complete Blood Count (CBC)', date: 'Yesterday', time: '2:00 PM - 5:00 PM', status: 'In Lab', patientName: 'Clark Kent', address: '344 Clinton St, Metropolis, NY 10001' },
  { id: 'bk9084', service: 'HbA1c & Fasting Glucose', date: 'Last Monday', time: 'Morning', status: 'Completed', patientName: 'Tony Stark', address: '10880 Malibu Point, Malibu, CA 90265', reportName: 'Metabolic_Panel_Stark.pdf', reportUrl: dummyPdfBase64 },
  { id: 'bk9085', service: 'Liver Function Test (LFT)', date: '2025-10-12', time: 'Morning', status: 'Completed', patientName: 'Johnathan Doe', address: '123 Maple Street, Apt 4B, Springfield, IL 62701', reportName: 'Liver_Function_Test.pdf', reportUrl: dummyPdfBase64 },
  { id: 'bk9086', service: 'Vitamin D, Vitamin B12', date: 'Next Week', time: 'Mid-Day', status: 'Pending', patientName: 'Peter Parker', address: '20 Ingram St, Queens, NY 11375' },
  { id: 'bk9087', service: 'Thyroid Profile', date: 'Cancelled', time: '-', status: 'Cancelled', patientName: 'Diana Prince', address: 'Embassy Row, Washington DC 20008' }
];

const defaultAddresses: Address[] = [
  { id: 'a1', type: 'Home', street: '123 Maple Street, Apt 4B', city: 'Springfield, IL 62701', isPrimary: true },
  { id: 'a2', type: 'Office', street: '456 Corporate Blvd, Suite 200', city: 'Springfield, IL 62702', isPrimary: false }
];

const defaultOrders: Order[] = [
  { id: '#90891', name: 'Prescription: Dermatologist_Apr.pdf', date: 'Just now', status: 'Reviewing', patientName: 'Emma Stone', address: '142 Hollywood Blvd, Apt 7, Los Angeles, CA 90028' },
  { id: '#90892', name: 'Ibuprofen 400mg & Vitamin C', date: '2 Hours Ago', status: 'Out for Delivery', patientName: 'Bruce Wayne', address: '1007 Mountain Drive, Gotham, NJ 07001' },
  { id: '#90893', name: 'Lisinopril 10mg', date: 'Yesterday', status: 'Delivered', patientName: 'Tony Stark', address: '10880 Malibu Point, Malibu, CA 90265' },
  { id: '#90894', name: 'Prescription: General_Checkup.jpg', date: 'Just now', status: 'Reviewing', patientName: 'Clark Kent', address: '344 Clinton St, Metropolis, NY 10001' },
  { id: '#90895', name: 'Amoxicillin 500mg (Antibiotic)', date: 'Oct 01, 2025', status: 'Delivered', patientName: 'Miles Morales', address: 'Brooklyn Visions Academy, NY 11201' },
  { id: '#12345', name: 'Monthly Hypertension Meds', date: 'Today', status: 'Out for Delivery', patientName: 'Johnathan Doe', address: '123 Maple Street, Apt 4B, Springfield, IL 62701' }
];

const defaultCatalog: TestCategory[] = [
  {
    name: "Routine & Preventive",
    tests: [
      { name: 'Complete Blood Count (CBC)', desc: 'Measures RBC, WBC, hemoglobin & platelets.' },
      { name: 'Basic Metabolic Panel (BMP)', desc: 'Checks glucose, calcium, & electrolytes.' },
      { name: 'Comprehensive Metabolic', desc: 'BMP + Liver & Kidney function.' },
      { name: 'Lipid Profile', desc: 'Total Cholesterol, LDL, HDL, Triglycerides.' }
    ]
  },
  {
    name: "Organ-Specific",
    tests: [
      { name: 'Liver Function Test (LFT)', desc: 'Bilirubin, ALT, AST, ALP, & Albumin.' },
      { name: 'Kidney Function Test', desc: 'Creatinine, Urea, & Uric Acid.' },
      { name: 'Thyroid Profile', desc: 'T3, T4, and TSH levels.' },
      { name: 'Cardiac Markers', desc: 'Troponin, CK-MB for heart muscle damage.' },
      { name: 'Pancreatic Tests', desc: 'Amylase and Lipase.' }
    ]
  },
  {
    name: "Diabetes & Metabolic",
    tests: [
      { name: 'HbA1c', desc: 'Average blood sugar over the last 3 months.' },
      { name: 'Fasting Blood Glucose', desc: 'Baseline glucose levels (FBS).' },
      { name: 'Insulin Levels', desc: 'Checking for insulin resistance.' }
    ]
  },
  {
    name: "Infectious & Immunity",
    tests: [
      { name: 'Fever Panel', desc: 'Malaria, Dengue, Typhoid & Chikungunya.' },
      { name: 'Viral Markers', desc: 'Hepatitis (B & C), HIV & COVID-19.' },
      { name: 'Inflammatory Markers', desc: 'CRP & ESR levels.' },
      { name: 'Allergy Testing', desc: 'IgE levels for specific allergens.' }
    ]
  },
  {
    name: "Vitamins & Minerals",
    tests: [
      { name: 'Vitamin D', desc: 'For bone health and immunity.' },
      { name: 'Vitamin B12', desc: 'For nerve function and energy.' },
      { name: 'Iron Studies', desc: 'Ferritin, Iron, & TIBC for Anemia.' }
    ]
  },
  {
    name: "Specialty & Advanced Tests",
    tests: [
      { name: 'Tumor Markers', desc: 'PSA (Prostate), CA-125 (Ovarian), AFP.' },
      { name: 'Hormone Panels', desc: 'Testosterone, Estrogen, PCOD/PCOS panels.' },
      { name: 'Clinical Pathology', desc: 'Urine Routine & Microscopy, Stool Analysis.' },
      { name: 'Biopsy/Cytology', desc: 'Pap Smear (Cervical cancer screening).' }
    ]
  }
];

const UserContext = createContext<UserContextType | undefined>(undefined);

export function UserProvider({ children }: { children: React.ReactNode }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false);
  
  const [profile, setProfile] = useState<UserProfile>(defaultProfile);
  const [bookings, setBookings] = useState<Booking[]>(defaultBookings);
  const [addresses, setAddresses] = useState<Address[]>(defaultAddresses);
  const [orders, setOrders] = useState<Order[]>(defaultOrders);
  const [catalog, setCatalog] = useState<TestCategory[]>(defaultCatalog);

  const login = () => { setIsLoggedIn(true); setIsAdmin(false); };
  const loginAsAdmin = () => { setIsLoggedIn(true); setIsAdmin(true); };
  const logout = () => { setIsLoggedIn(false); setIsAdmin(false); };

  const updateProfile = (updates: Partial<UserProfile>) => setProfile(prev => ({ ...prev, ...updates }));

  const addBooking = (b: Omit<Booking, 'id' | 'status'>) => {
    const newBooking: Booking = { ...b, id: Math.random().toString(36).substring(2, 9), status: 'Pending' };
    setBookings(prev => [newBooking, ...prev]);
  };

  const cancelBooking = (id: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status: 'Cancelled' } : b));
  };

  const updateBookingStatus = (id: string, status: BookingStatus) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, status } : b));
  };
  
  const attachReportToBooking = (id: string, reportName: string, reportUrl: string) => {
    setBookings(prev => prev.map(b => b.id === id ? { ...b, reportName, reportUrl, status: 'Completed' } : b));
  };

  const addAddress = (a: Omit<Address, 'id'>) => {
    const newAddr: Address = { ...a, id: Math.random().toString(36).substring(2, 9) };
    if (newAddr.isPrimary) {
      setAddresses(prev => prev.map(pa => ({ ...pa, isPrimary: false })).concat(newAddr));
    } else {
      setAddresses(prev => [...prev, newAddr]);
    }
  };

  const deleteAddress = (id: string) => setAddresses(prev => prev.filter(a => a.id !== id));

  const addOrder = (name: string, patientName: string, address: string) => {
    const newOrder: Order = { id: '#' + Math.floor(Math.random() * 90000 + 10000), name, date: 'Just now', status: 'Reviewing', patientName, address };
    setOrders(prev => [newOrder, ...prev]);
  };

  const updateOrderStatus = (id: string, status: Order['status']) => {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  };

  return (
    <UserContext.Provider value={{
      isLoggedIn, isAdmin, login, loginAsAdmin, logout,
      profile, updateProfile,
      bookings, addBooking, cancelBooking, updateBookingStatus, attachReportToBooking,
      addresses, addAddress, deleteAddress,
      orders, addOrder, updateOrderStatus,
      catalog, setCatalog
    }}>
      {children}
    </UserContext.Provider>
  );
}

export function useUser() {
  const context = useContext(UserContext);
  if (context === undefined) throw new Error('useUser must be used within a UserProvider');
  return context;
}
