import React, { useState } from 'react';
import { Card } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Button } from './components/ui/button';
import { 
  Home, 
  Upload, 
  Download, 
  Factory, 
  Pill, 
  Heart, 
  Users, 
  UserCheck, 
  BarChart3, 
  Settings,
  TrendingUp,
  Truck,
  Package,
  Menu,
  X,
  Star,
  ShoppingCart,
  ArrowRight,
  Shield,
  Clock,
  Award,
  Phone,
  Mail,
  Globe,
  MapPin
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { ImageWithFallback } from './components/figma/ImageWithFallback';

type NavigationItem = 'home' | 'dashboard' | 'exports' | 'imports' | 'manufacturing' | 'allopathy' | 'ayurdayic' | 'suppliers' | 'customers' | 'analytics' | 'settings';

const revenueData = [
  { month: 'Do', value: 20 },
  { month: 'Mon', value: 35 },
  { month: 'Sv', value: 30 },
  { month: 'Mon', value: 50 },
  { month: 'Dx', value: 25 },
  { month: 'Meh', value: 65 },
  { month: 'Mon', value: 80 },
];

const activityData = [
  { month: 'Do', exports: 1, imports: 0.5 },
  { month: 'Mon', exports: 2, imports: 1.5 },
  { month: 'Sv', exports: 3, imports: 2 },
  { month: 'Mon', exports: 6, imports: 4 },
  { month: 'Dx', exports: 3, imports: 1.5 },
  { month: 'Meh', exports: 8, imports: 5 },
  { month: 'Mon', exports: 10, imports: 7 },
];

const productShareData = [
  { name: 'Allopathy', value: 60, color: '#0f766e' },
  { name: 'Ayurveda', value: 30, color: '#059669' },
  { name: 'Others', value: 10, color: '#34d399' },
];

const allopathyMedicines = [
  {
    id: 1,
    name: 'Paracetamol Tablets',
    description: 'Pain relief and fever reducer tablets, 500mg',
    image: 'https://images.unsplash.com/photo-1641561421178-db8542057811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbGxvcGF0aHklMjBtZWRpY2luZSUyMHRhYmxldHMlMjBwaWxsc3xlbnwxfHx8fDE3NTgwMTQ0NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 289,
    originalPrice: 340,
    discount: 15,
    badge: 'Bestseller'
  },
  {
    id: 2,
    name: 'Antibiotic Capsules',
    description: 'Pharmaceutical capsules for bacterial infections, 250mg',
    image: 'https://images.unsplash.com/photo-1624362772755-4d5843e67047?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwaGFybWFjZXV0aWNhbCUyMGNhcHN1bGVzJTIwbWVkaWNpbmV8ZW58MXx8fHwxNzU4MDE0NDYwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 180,
    originalPrice: 220,
    discount: 18,
    badge: null
  },
  {
    id: 3,
    name: 'Prescription Drugs',
    description: 'Various prescription medications, multi-vitamin',
    image: 'https://images.unsplash.com/photo-1631980838902-e1eea9c12c67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2FsJTIwcGlsbHMlMjBwcmVzY3JpcHRpb24lMjBkcnVnc3xlbnwxfHx8fDE3NTgwMTQ0NjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 25,
    originalPrice: 35,
    discount: 29,
    badge: 'Lowest Price'
  },
  {
    id: 4,
    name: 'Medicine Bottles',
    description: 'Pharmacy medicine bottles and liquid medications',
    image: 'https://images.unsplash.com/photo-1543709533-c032159da7b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWRpY2luZSUyMGJvdHRsZXMlMjBwaGFybWFjeXxlbnwxfHx8fDE3NTgwMTQ0NjZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 175,
    originalPrice: 200,
    discount: 13,
    badge: null
  },
  {
    id: 5,
    name: 'Antibiotic Tablets',
    description: 'Strong antibiotic medication tablets, 750mg',
    image: 'https://images.unsplash.com/photo-1624204921625-49bb8dce6730?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbnRpYmlvdGljJTIwbWVkaWNpbmUlMjB0YWJsZXRzfGVufDF8fHx8MTc1ODAxNDQ3MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 320,
    originalPrice: 380,
    discount: 16,
    badge: 'Bestseller'
  },
  {
    id: 6,
    name: 'Insulin Syringe',
    description: 'Diabetes insulin injection syringe, sterile',
    image: 'https://images.unsplash.com/photo-1745939931505-da371555a603?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpbnN1bGluJTIwc3lyaW5nZSUyMG1lZGljaW5lJTIwZGlhYmV0ZXN8ZW58MXx8fHwxNzU4MDE3OTY5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 450,
    originalPrice: 500,
    discount: 10,
    badge: null
  },
  {
    id: 7,
    name: 'Vitamin Supplements',
    description: 'Multi-vitamin capsules for health, 60 caps',
    image: 'https://images.unsplash.com/photo-1624362772755-4d5843e67047?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx2aXRhbWluJTIwc3VwcGxlbWVudHMlMjBjYXBzdWxlcyUyMGhlYWx0aHxlbnwxfHx8fDE3NTgwMTc5NzJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 399,
    originalPrice: 450,
    discount: 11,
    badge: 'Bestseller'
  },
  {
    id: 8,
    name: 'Blood Pressure Medicine',
    description: 'BP control tablets, 30 count',
    image: 'https://images.unsplash.com/photo-1617881770125-6fb0d039ecde?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxibG9vZCUyMHByZXNzdXJlJTIwbWVkaWNpbmUlMjB0YWJsZXRzfGVufDF8fHx8MTc1ODAxNzk3NXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 275,
    originalPrice: 325,
    discount: 15,
    badge: null
  },
  {
    id: 9,
    name: 'Cough Syrup',
    description: 'Cold and cough relief syrup, 200ml',
    image: 'https://images.unsplash.com/photo-1577276218751-2ffe1caa4994?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3VnaCUyMHN5cnVwJTIwbWVkaWNpbmUlMjBib3R0bGV8ZW58MXx8fHwxNzU4MDE3OTgwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 125,
    originalPrice: 150,
    discount: 17,
    badge: 'Lowest Price'
  },
  {
    id: 10,
    name: 'Aspirin Pain Relief',
    description: 'Aspirin tablets for pain and inflammation, 100 count',
    image: 'https://images.unsplash.com/photo-1616526628217-c21fd2eef624?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3BpcmluJTIwcGFpbiUyMHJlbGllZiUyMHRhYmxldHN8ZW58MXx8fHwxNzU4MDIwNzE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 95,
    originalPrice: 120,
    discount: 21,
    badge: 'Bestseller'
  },
  {
    id: 11,
    name: 'Ibuprofen Anti-Inflammatory',
    description: 'Ibuprofen pills for pain and fever, 200mg',
    image: 'https://images.unsplash.com/photo-1612448071097-a6b55cf216c4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpYnVwcm9mZW4lMjBtZWRpY2luZSUyMHBpbGxzfGVufDF8fHx8MTc1ODAyMDcyNHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 145,
    originalPrice: 170,
    discount: 15,
    badge: null
  },
  {
    id: 12,
    name: 'Antihistamine Allergy Relief',
    description: 'Allergy medicine for seasonal allergies, 30 tablets',
    image: 'https://images.unsplash.com/photo-1616526629747-c72ee5b45fd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbnRpaGlzdGFtaW5lJTIwYWxsZXJneSUyMG1lZGljaW5lfGVufDF8fHx8MTc1ODAyMDcyOHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 220,
    originalPrice: 260,
    discount: 15,
    badge: null
  },
  {
    id: 13,
    name: 'Calcium Supplement',
    description: 'Calcium tablets for bone health, 500mg',
    image: 'https://images.unsplash.com/photo-1740592754365-2117f5977528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYWxjaXVtJTIwc3VwcGxlbWVudCUyMHRhYmxldHN8ZW58MXx8fHwxNzU4MDIwNzMyfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 299,
    originalPrice: 350,
    discount: 15,
    badge: 'Bestseller'
  },
  {
    id: 14,
    name: 'Antacid Stomach Relief',
    description: 'Antacid tablets for heartburn and indigestion',
    image: 'https://images.unsplash.com/photo-1616526628254-3237a81c18ce?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbnRhY2lkJTIwc3RvbWFjaCUyMG1lZGljaW5lfGVufDF8fHx8MTc1ODAyMDczN3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 85,
    originalPrice: 100,
    discount: 15,
    badge: 'Lowest Price'
  },
  {
    id: 15,
    name: 'Omega-3 Fish Oil',
    description: 'Fish oil capsules for heart health, 60 capsules',
    image: 'https://images.unsplash.com/photo-1576437293196-fc3080b75964?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxvbWVnYSUyMDMlMjBmaXNoJTIwb2lsJTIwY2Fwc3VsZXN8ZW58MXx8fHwxNzU4MDIwNzQwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 549,
    originalPrice: 650,
    discount: 16,
    badge: 'Bestseller'
  },
  {
    id: 16,
    name: 'Iron Supplement',
    description: 'Iron tablets for anemia prevention, 65mg',
    image: 'https://images.unsplash.com/photo-1596177583101-26b7dada4f5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxpcm9uJTIwc3VwcGxlbWVudCUyMHRhYmxldHN8ZW58MXx8fHwxNzU4MDIwNzQ0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 195,
    originalPrice: 230,
    discount: 15,
    badge: null
  },
  {
    id: 17,
    name: 'Probiotic Digestive Health',
    description: 'Probiotic capsules for gut health, 30 count',
    image: 'https://images.unsplash.com/photo-1668440241182-b9c93a5b6a1a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9iaW90aWMlMjBkaWdlc3RpdmUlMjBjYXBzdWxlc3xlbnwxfHx8fDE3NTgwMjA3NDh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 425,
    originalPrice: 500,
    discount: 15,
    badge: null
  },
  {
    id: 18,
    name: 'Zinc Immune Support',
    description: 'Zinc tablets for immune system support, 50mg',
    image: 'https://images.unsplash.com/photo-1664376694240-14da625cc0c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx6aW5jJTIwc3VwcGxlbWVudCUyMGltbXVuZSUyMHN5c3RlbXxlbnwxfHx8fDE3NTgwMjA3NTJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 165,
    originalPrice: 195,
    discount: 15,
    badge: 'Lowest Price'
  },
  {
    id: 19,
    name: 'Magnesium Supplement',
    description: 'Magnesium tablets for muscle and nerve function',
    image: 'https://images.unsplash.com/photo-1740592754365-2117f5977528?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWduZXNpdW0lMjBzdXBwbGVtZW50JTIwdGFibGV0c3xlbnwxfHx8fDE3NTgwMjA3NTZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 275,
    originalPrice: 320,
    discount: 14,
    badge: null
  }
];

const ayurvedicMedicines = [
  {
    id: 1,
    name: 'Dhootapapeshwar Amlapita Mishran Suspension',
    description: 'Traditional ayurvedic herbal medicine blend, 450 ml',
    image: 'https://images.unsplash.com/photo-1705083649602-03c5fbae2e89?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXVydmVkaWMlMjBoZXJicyUyMG1lZGljaW5lJTIwbmF0dXJhbHxlbnwxfHx8fDE3NTgwMTQ0NzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 289,
    originalPrice: 340,
    discount: 15,
    badge: 'Bestseller'
  },
  {
    id: 2,
    name: 'Patanjali Amla Chatpata Candy',
    description: 'Herbal amla candy with traditional spices, 500 gm',
    image: 'https://images.unsplash.com/photo-1677599082447-6549af4c5454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoZXJiYWwlMjBtZWRpY2luZSUyMGF5dXJ2ZWRhJTIwc3BpY2VzfGVufDF8fHx8MTc1ODAxNDQ3N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 180,
    originalPrice: 220,
    discount: 18,
    badge: null
  },
  {
    id: 3,
    name: 'Saaral Amla with Honey',
    description: 'Natural amla with pure honey, 100 gm',
    image: 'https://images.unsplash.com/photo-1718632167650-c6a11c429cdc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJtZXJpYyUyMG5hdHVyYWwlMjBtZWRpY2luZSUyMGF5dXJ2ZWRhfGVufDF8fHx8MTc1ODAxNDQ4MHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 25,
    originalPrice: 35,
    discount: 29,
    badge: 'Lowest Price'
  },
  {
    id: 4,
    name: 'Patanjali Amla Candy',
    description: 'Traditional amla candy for health, 500 gm',
    image: 'https://images.unsplash.com/photo-1677599082447-6549af4c5454?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmFkaXRpb25hbCUyMGhlcmJhbCUyMHBvd2RlciUyMG1lZGljaW5lfGVufDF8fHx8MTc1ODAxNDQ4M3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 175,
    originalPrice: 200,
    discount: 13,
    badge: null
  },
  {
    id: 5,
    name: 'Apollo Pharmacy Amla Candy',
    description: 'Natural ayurvedic amla candy, 250 gm',
    image: 'https://images.unsplash.com/photo-1638273884251-b08d19baf743?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxheXVydmVkaWMlMjBtZWRpY2luZSUyMGJvdHRsZXMlMjBuYXR1cmFsJTIwaGVyYnN8ZW58MXx8fHwxNzU4MDE0NDg2fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 110,
    originalPrice: 130,
    discount: 15,
    badge: 'Lowest Price'
  },
  {
    id: 6,
    name: 'Ashwagandha Capsules',
    description: 'Stress relief herbal supplement, 60 caps',
    image: 'https://images.unsplash.com/photo-1734607404662-cd5e59e22e87?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc2h3YWdhbmRoYSUyMGhlcmJhbCUyMHN1cHBsZW1lbnQlMjBheXVydmVkYXxlbnwxfHx8fDE3NTgwMTc5ODN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 350,
    originalPrice: 400,
    discount: 13,
    badge: 'Bestseller'
  },
  {
    id: 7,
    name: 'Triphala Powder',
    description: 'Digestive ayurvedic herbal powder, 200g',
    image: 'https://images.unsplash.com/photo-1679664672289-b6587f99df9d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0cmlwaGFsYSUyMGF5dXJ2ZWRpYyUyMHBvd2RlciUyMGhlcmJzfGVufDF8fHx8MTc1ODAxNzk4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 225,
    originalPrice: 275,
    discount: 18,
    badge: null
  },
  {
    id: 8,
    name: 'Brahmi Herbal Supplement',
    description: 'Memory enhancer ayurvedic herb, 100g',
    image: 'https://images.unsplash.com/photo-1721786838518-c15e74230789?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFobWklMjBoZXJiYWwlMjBtZWRpY2luZSUyMGF5dXJ2ZWRhfGVufDF8fHx8MTc1ODAxNzk5MXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 195,
    originalPrice: 240,
    discount: 19,
    badge: 'Lowest Price'
  },
  {
    id: 9,
    name: 'Neem Capsules',
    description: 'Natural blood purifier capsules, 60 caps',
    image: 'https://images.unsplash.com/photo-1649175228665-52621e214126?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuZWVtJTIwYXl1cnZlZGljJTIwY2Fwc3VsZXMlMjBuYXR1cmFsfGVufDF8fHx8MTc1ODAxNzk5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 160,
    originalPrice: 190,
    discount: 16,
    badge: null
  },
  {
    id: 10,
    name: 'Turmeric Curcumin Capsules',
    description: 'Anti-inflammatory turmeric supplement, 500mg',
    image: 'https://images.unsplash.com/photo-1694101674840-8b568dae128e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx0dXJtZXJpYyUyMGN1cmN1bWluJTIwY2Fwc3VsZXMlMjBheXVydmVkYXxlbnwxfHx8fDE3NTgwMjA3NjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 385,
    originalPrice: 450,
    discount: 14,
    badge: 'Bestseller'
  },
  {
    id: 11,
    name: 'Ginger Herbal Supplement',
    description: 'Natural ginger capsules for digestion, 250mg',
    image: 'https://images.unsplash.com/photo-1630960895340-1fb48a46a55f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaW5nZXIlMjBoZXJiYWwlMjBzdXBwbGVtZW50JTIwbmF0dXJhbHxlbnwxfHx8fDE3NTgwMjA3NjR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 245,
    originalPrice: 290,
    discount: 16,
    badge: null
  },
  {
    id: 12,
    name: 'Giloy Immunity Booster',
    description: 'Natural immunity enhancer ayurvedic herb, 60 caps',
    image: 'https://images.unsplash.com/photo-1588066380635-3a2875ea4d0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWxveSUyMGltbXVuaXR5JTIwYXl1cnZlZGljJTIwaGVyYnxlbnwxfHx8fDE3NTgwMjA3Njh8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 295,
    originalPrice: 350,
    discount: 16,
    badge: 'Bestseller'
  },
  {
    id: 13,
    name: 'Moringa Superfood Powder',
    description: 'Nutrient-rich moringa powder, 200g',
    image: 'https://images.unsplash.com/photo-1666269013368-41ba9ca95958?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3JpbmdhJTIwaGVyYmFsJTIwcG93ZGVyJTIwc3VwZXJmb29kfGVufDF8fHx8MTc1ODAyMDc3Mnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 465,
    originalPrice: 550,
    discount: 15,
    badge: null
  },
  {
    id: 14,
    name: 'Garcinia Cambogia Extract',
    description: 'Natural weight management supplement, 60 caps',
    image: 'https://images.unsplash.com/photo-1657961940670-5eb629703240?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnYXJjaW5pYSUyMGNhbWJvZ2lhJTIwd2VpZ2h0JTIwbG9zc3xlbnwxfHx8fDE3NTgwMjA3NzV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 425,
    originalPrice: 500,
    discount: 15,
    badge: null
  },
  {
    id: 15,
    name: 'Fenugreek Herbal Capsules',
    description: 'Blood sugar support ayurvedic supplement, 500mg',
    image: 'https://images.unsplash.com/photo-1523302270222-0f256786563c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW51Z3JlZWslMjBoZXJiYWwlMjBjYXBzdWxlcyUyMGF5dXJ2ZWRhfGVufDF8fHx8MTc1ODAyMDc3OXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 285,
    originalPrice: 340,
    discount: 16,
    badge: 'Lowest Price'
  },
  {
    id: 16,
    name: 'Amla Vitamin C Natural',
    description: 'Natural vitamin C from amla, 60 tablets',
    image: 'https://images.unsplash.com/photo-1694101674840-8b568dae128e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbWxhJTIwdml0YW1pbiUyMGMlMjBheXVydmVkaWN8ZW58MXx8fHwxNzU4MDIwNzgzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 235,
    originalPrice: 280,
    discount: 16,
    badge: null
  },
  {
    id: 17,
    name: 'Holy Basil Tulsi Capsules',
    description: 'Stress relief and respiratory health, 500mg',
    image: 'https://images.unsplash.com/photo-1647804963985-3589a3b8f975?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxob2x5JTIwYmFzaWwlMjB0dWxzaSUyMGNhcHN1bGVzfGVufDF8fHx8MTc1ODAyMDc4N3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 315,
    originalPrice: 375,
    discount: 16,
    badge: 'Bestseller'
  },
  {
    id: 18,
    name: 'Boswellia Joint Support',
    description: 'Joint health and mobility support, 400mg',
    image: 'https://images.unsplash.com/photo-1565113423207-a492a62a70fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxib3N3ZWxsaWElMjBqb2ludCUyMHN1cHBvcnQlMjBheXVydmVkYXxlbnwxfHx8fDE3NTgwMjA3OTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 395,
    originalPrice: 465,
    discount: 15,
    badge: null
  },
  {
    id: 19,
    name: 'Aloe Vera Gel Capsules',
    description: 'Digestive health and skin wellness, 500mg',
    image: 'https://images.unsplash.com/photo-1722843065077-f47ea1269bd8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhbG9lJTIwdmVyYSUyMGhlcmJhbCUyMGdlbCUyMGNhcHN1bGVzfGVufDF8fHx8MTc1ODAyMDc5NHww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
    price: 265,
    originalPrice: 315,
    discount: 16,
    badge: 'Lowest Price'
  }
];

const featuredProducts = [
  ...allopathyMedicines.slice(0, 3).map(product => ({ ...product, id: `allopathy-${product.id}` })),
  ...ayurvedicMedicines.slice(0, 3).map(product => ({ ...product, id: `ayurvedic-${product.id}` }))
];

export default function App() {
  const [activeView, setActiveView] = useState<NavigationItem>('home');
  const [sidebarOpen, setSidebarOpen] = useState(true);

  const navigationItems = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'dashboard', label: 'Dashboard', icon: BarChart3 },
    { id: 'exports', label: 'Exports', icon: Upload },
    { id: 'imports', label: 'Imports', icon: Download },
    { id: 'manufacturing', label: 'Manufacturing', icon: Factory },
    { id: 'allopathy', label: 'Products (Allopathy)', icon: Pill },
    { id: 'ayurdayic', label: 'Products (Ayurdayic)', icon: Heart },
    { id: 'suppliers', label: 'Suppliers', icon: Users },
    { id: 'customers', label: 'Customers', icon: UserCheck },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'settings', label: 'Settings', icon: Settings },
  ];

  const ProductCard = ({ product }: { product: typeof allopathyMedicines[0] }) => (
    <Card className="overflow-hidden group hover:shadow-lg transition-all duration-300">
      {product.badge && (
        <div className="absolute top-2 left-2 z-10">
          <Badge 
            variant="secondary" 
            className={`text-xs px-2 py-1 ${
              product.badge === 'Bestseller' ? 'bg-purple-100 text-purple-700' : 'bg-yellow-100 text-yellow-700'
            }`}
          >
            {product.badge}
          </Badge>
        </div>
      )}
      <div className="aspect-square bg-gray-50 overflow-hidden">
        <ImageWithFallback
          src={product.image}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-4 space-y-3">
        <h3 className="font-medium text-sm line-clamp-2 min-h-[2.5rem]">{product.name}</h3>
        <div className="space-y-2">
          <div className="flex items-center space-x-3">
            <span className="font-medium text-lg">₹{product.price}</span>
            <span className="text-sm text-muted-foreground line-through">MRP ₹{product.originalPrice}</span>
            <span className="text-xs text-green-600 font-medium">{product.discount}% off</span>
          </div>
          <Button className="w-full bg-teal-600 hover:bg-teal-700 text-white">
            Add
          </Button>
        </div>
      </div>
    </Card>
  );

  const renderHome = () => (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-6 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-teal-600/10 to-green-600/10"></div>
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-green-100 text-green-700 px-3 py-1">
                  Global Healthcare Solutions
                </Badge>
                <h1 className="text-5xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                  MEDI-GLOBAL EXIM
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  Your trusted partner in pharmaceutical exports and imports. 
                  Connecting global healthcare with quality medicines and innovative solutions.
                </p>
              </div>
              <div className="flex flex-wrap gap-4">
                <Button size="lg" className="bg-teal-600 hover:bg-teal-700">
                  Explore Products <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button size="lg" variant="outline" onClick={() => setActiveView('dashboard')}>
                  View Dashboard
                </Button>
              </div>
              <div className="flex items-center space-x-8 pt-4">
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">150+</div>
                  <div className="text-sm text-gray-600">Countries</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">1M+</div>
                  <div className="text-sm text-gray-600">Products</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-teal-600">25+</div>
                  <div className="text-sm text-gray-600">Years</div>
                </div>
              </div>
            </div>
            <div className="relative">
              <div className="relative rounded-2xl overflow-hidden shadow-2xl">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1631507623121-eaaba8d4e7dc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBwaGFybWFjeSUyMG1lZGljYWwlMjBoZXJvfGVufDF8fHx8MTc1ODAxNzIyNnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Modern Pharmacy"
                  className="w-full h-[400px] object-cover"
                />
              </div>
              <div className="absolute -bottom-6 -right-6 bg-white rounded-xl shadow-lg p-4">
                <div className="flex items-center space-x-3">
                  <div className="p-2 bg-green-100 rounded-lg">
                    <Shield className="h-6 w-6 text-green-600" />
                  </div>
                  <div>
                    <div className="font-medium">FDA Approved</div>
                    <div className="text-sm text-gray-600">Quality Assured</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose Us</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              We provide comprehensive pharmaceutical solutions with unmatched quality and global reach.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="p-3 bg-teal-100 rounded-full w-fit mx-auto mb-4">
                <Clock className="h-8 w-8 text-teal-600" />
              </div>
              <h3 className="text-xl font-medium mb-2">Fast Delivery</h3>
              <p className="text-gray-600">Global shipping with express delivery options to 150+ countries worldwide.</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="p-3 bg-green-100 rounded-full w-fit mx-auto mb-4">
                <Shield className="h-8 w-8 text-green-600" />
              </div>
              <h3 className="text-xl font-medium mb-2">Quality Assured</h3>
              <p className="text-gray-600">FDA approved medicines with strict quality control and certification.</p>
            </Card>
            <Card className="p-6 text-center hover:shadow-lg transition-shadow">
              <div className="p-3 bg-purple-100 rounded-full w-fit mx-auto mb-4">
                <Award className="h-8 w-8 text-purple-600" />
              </div>
              <h3 className="text-xl font-medium mb-2">25+ Years Experience</h3>
              <p className="text-gray-600">Trusted pharmaceutical partner with decades of industry expertise.</p>
            </Card>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-16 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Featured Products</h2>
              <p className="text-gray-600">Discover our most popular medicines and healthcare products</p>
            </div>
            <Button variant="outline" onClick={() => setActiveView('allopathy')}>
              View All Products <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="py-16 px-6 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Product Categories</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore our comprehensive range of pharmaceutical products across different categories.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveView('allopathy')}>
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-blue-100 rounded-xl">
                  <Pill className="h-8 w-8 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-medium mb-2">Allopathic Medicines</h3>
                  <p className="text-gray-600 mb-4">Modern pharmaceutical solutions including tablets, capsules, and liquid medicines.</p>
                  <div className="flex items-center text-blue-600 font-medium">
                    Browse Products <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </div>
            </Card>
            <Card className="p-8 hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setActiveView('ayurdayic')}>
              <div className="flex items-center space-x-4">
                <div className="p-4 bg-green-100 rounded-xl">
                  <Heart className="h-8 w-8 text-green-600" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-medium mb-2">Ayurvedic Medicines</h3>
                  <p className="text-gray-600 mb-4">Traditional herbal medicines and natural healthcare products for holistic wellness.</p>
                  <div className="flex items-center text-green-600 font-medium">
                    Browse Products <ArrowRight className="ml-2 h-4 w-4" />
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-6 bg-gradient-to-r from-teal-600 to-green-600 text-white">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Partner With Us?</h2>
          <p className="text-xl mb-8 opacity-90">
            Join thousands of healthcare providers worldwide who trust MEDI-GLOBAL EXIM for their pharmaceutical needs.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button size="lg" variant="secondary">
              <ShoppingCart className="mr-2 h-4 w-4" />
              Start Shopping
            </Button>
            <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-teal-600">
              Contact Sales
            </Button>
          </div>
        </div>
      </section>
    </div>
  );

  const renderDashboard = () => (
    <div className="p-6 space-y-6">
      {/* Top metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Total Revenue (YTD)</p>
            <div className="space-y-4">
              <div className="text-3xl font-medium">$150M</div>
              <div className="h-16">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={revenueData}>
                    <Line 
                      type="monotone" 
                      dataKey="value" 
                      stroke="#10b981" 
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Shipments</p>
            <p className="text-xs text-muted-foreground">(Monthly)</p>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Truck className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-medium">250</div>
                <p className="text-sm text-muted-foreground">Exports, 180 Imports</p>
              </div>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-2">
            <p className="text-sm text-muted-foreground">Production Units</p>
            <p className="text-xs text-muted-foreground">(Last Q)</p>
            <div className="flex items-center space-x-3">
              <div className="p-2 bg-green-100 rounded-lg">
                <Package className="h-6 w-6 text-green-600" />
              </div>
              <div>
                <div className="text-2xl font-medium">1.1M</div>
                <p className="text-sm text-muted-foreground">Allopthy, 450K</p>
                <p className="text-sm text-muted-foreground">Others, 10 Customers</p>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card className="p-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Global Activity Trend</h3>
            <div className="flex items-center space-x-4 text-sm">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span>Exports</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-teal-500 rounded-full"></div>
                <span>Imports</span>
              </div>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={activityData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="month" />
                  <YAxis />
                  <Line 
                    type="monotone" 
                    dataKey="exports" 
                    stroke="#3b82f6" 
                    strokeWidth={2}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="imports" 
                    stroke="#14b8a6" 
                    strokeWidth={2}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <div className="space-y-4">
            <h3 className="text-lg font-medium">Product Share</h3>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={productShareData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {productShareData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="space-y-2">
              {productShareData.map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: item.color }}
                    ></div>
                    <span className="text-sm">{item.name}</span>
                  </div>
                  <span className="text-sm font-medium">({item.value}%)</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>
    </div>
  );

  const renderProducts = (medicines: typeof allopathyMedicines, title: string) => (
    <div className="p-6">
      <h2 className="text-2xl font-medium mb-6">{title}</h2>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {medicines.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </div>
  );

  const renderContent = () => {
    switch (activeView) {
      case 'home':
        return renderHome();
      case 'dashboard':
        return renderDashboard();
      case 'allopathy':
        return renderProducts(allopathyMedicines, 'Allopathy Products');
      case 'ayurdayic':
        return renderProducts(ayurvedicMedicines, 'Ayurvedic Products');
      default:
        return (
          <div className="p-6 text-center">
            <p className="text-muted-foreground">
              {navigationItems.find(item => item.id === activeView)?.label} page is under development
            </p>
          </div>
        );
    }
  };

  const ModernHeader = () => (
    <header className="bg-white border-b border-gray-200 shadow-sm">
      {/* Top Info Bar */}
      <div className="bg-gradient-to-r from-teal-600 to-green-600 text-white py-2 px-6">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-sm">
          <div className="flex items-center space-x-8">
            <div className="flex items-center space-x-2">
              <Phone className="h-4 w-4" />
              <span>+91 98765 43210</span>
            </div>
            <div className="flex items-center space-x-2">
              <Mail className="h-4 w-4" />
              <span>info@medigloblexim.com</span>
            </div>
            <div className="flex items-center space-x-2">
              <Globe className="h-4 w-4" />
              <span>150+ Countries Served</span>
            </div>
          </div>
          <div className="flex items-center space-x-2">
            <MapPin className="h-4 w-4" />
            <span>Mumbai, India</span>
          </div>
        </div>
      </div>

      {/* Main Header */}
      <div className="px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div 
              className="flex items-center space-x-3 cursor-pointer" 
              onClick={() => setActiveView('home')}
            >
              <div className="p-3 bg-gradient-to-r from-teal-600 to-green-600 rounded-xl shadow-lg">
                <TrendingUp className="h-8 w-8 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-teal-600 to-green-600 bg-clip-text text-transparent">
                  MEDI-GLOBAL EXIM
                </h1>
                <p className="text-sm text-gray-600">Global Healthcare Solutions</p>
              </div>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center space-x-6">
              <div className="flex items-center space-x-2 text-sm">
                <Shield className="h-4 w-4 text-green-600" />
                <span className="text-gray-600">FDA Approved</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Award className="h-4 w-4 text-teal-600" />
                <span className="text-gray-600">25+ Years</span>
              </div>
              <div className="flex items-center space-x-2 text-sm">
                <Truck className="h-4 w-4 text-purple-600" />
                <span className="text-gray-600">Express Delivery</span>
              </div>
            </div>
            
            <Button
              variant="outline"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="ml-4"
            >
              {sidebarOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </Button>
          </div>
        </div>
      </div>

      {/* Page Title Bar */}
      <div className="bg-gray-50 border-t border-gray-200 px-6 py-3">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-xl font-medium text-gray-800 capitalize">
            {activeView === 'ayurdayic' ? 'Ayurvedic Products' : activeView.replace(/([A-Z])/g, ' $1').trim()}
          </h2>
        </div>
      </div>
    </header>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Modern Header - Always Visible */}
      <ModernHeader />
      
      <div className="relative">
        {/* Sidebar */}
        <div className={`${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        } fixed left-0 top-[180px] z-50 w-64 h-[calc(100vh-180px)] transition-transform duration-300 bg-slate-800 text-white flex flex-col shadow-xl`}>
          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-1">
            {navigationItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id as NavigationItem)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg text-left transition-colors ${
                    isActive 
                      ? 'bg-green-600 text-white' 
                      : 'text-slate-300 hover:text-white hover:bg-slate-700'
                  }`}
                >
                  <Icon className="h-5 w-5 flex-shrink-0" />
                  <span className="text-sm">{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        {/* Overlay */}
        {sidebarOpen && (
          <div 
            className="fixed inset-0 bg-black/50 z-40 top-[180px]" 
            onClick={() => setSidebarOpen(false)}
          />
        )}

        {/* Main Content */}
        <div className="overflow-hidden">
          <main className="h-[calc(100vh-180px)] overflow-y-auto bg-white">
            {renderContent()}
          </main>
        </div>
      </div>
    </div>
  );
}