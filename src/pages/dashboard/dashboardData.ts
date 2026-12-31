
import {
    LayoutDashboard,
    Users,
    UserPlus,
    CalendarCheck,
    Wallet,
    BookOpen,
    ClipboardList,
    GraduationCap,
    BarChart3,
    Settings,
} from "lucide-react";

export const navigation = [
    { label: "Today", path: "/dashboard", icon: LayoutDashboard },
    { label: "Students", path: "/students", icon: Users },
    { label: "Admissions", path: "/admissions", icon: UserPlus },
    { label: "Attendance", path: "/attendance", icon: CalendarCheck },
    { label: "Fees", path: "/fees", icon: Wallet },
    { label: "Courses & Batches", path: "/courses", icon: BookOpen },
    { label: "Tests & Results", path: "/tests", icon: ClipboardList },
    { label: "Teachers", path: "/teachers", icon: GraduationCap },
    { label: "Reports", path: "/reports", icon: BarChart3 },
    { label: "Settings", path: "/settings", icon: Settings },
];

export const dashboardStats = [
    {
        title: "Total students",
        value: "1,248",
        subtitle: "vs last month",
        trend: "+8.2%",
        icon: Users,
    },
    {
        title: "Today's attendance",
        value: "92.4%",
        subtitle: "vs yesterday",
        trend: "+2.4%",
        icon: CalendarCheck,
    },
    {
        title: "Fees collected",
        value: "₹4.85L",
        subtitle: "this month",
        trend: "+12.5%",
        icon: Wallet,
    },
    {
        title: "Active teachers",
        value: "36",
        subtitle: "across all batches",
        trend: "2 new",
        icon: GraduationCap,
    },
];

export const activities = [
    {
        name: "Rahul Sharma",
        detail: "New student admission",
        time: "10:42 AM",
        status: "Admission",
        color: "#A8CBB8",
    },
    {
        name: "Amit Sharma",
        detail: "Attendance marked",
        time: "10:18 AM",
        status: "Present",
        color: "#83B99A",
    },
    {
        name: "Priya Verma",
        detail: "Fee payment received",
        time: "09:56 AM",
        status: "Payment",
        color: "#D5B77D",
    },
    {
        name: "Rohan Gupta",
        detail: "Leave application submitted",
        time: "09:30 AM",
        status: "Pending",
        color: "#D98282",
    },
];

export const attendanceStats = [
    { label: "Present", count: "1,154", color: "#83B99A" },
    { label: "Absent", count: "64", color: "#D98282" },
    { label: "Late", count: "18", color: "#D5B77D" },
    { label: "On leave", count: "12", color: "#8FA6B9" },
];

export const quickOverview = [
    {
        label: "Pending fee payments",
        value: "₹68,500",
        icon: Wallet,
        color: "#D5B77D",
    },
    {
        label: "New admissions",
        value: "24",
        icon: UserPlus,
        color: "#83B99A",
    },
    {
        label: "Upcoming tests",
        value: "3",
        icon: ClipboardList,
        color: "#8FA6B9",
    },
];

export const scheduleItems = [
    {
        title: "JEE Morning Batch",
        time: "08:00 AM – 10:00 AM · Room 01",
        icon: "clock",
        color: "primary",
    },
    {
        title: "Mathematics Test",
        time: "11:00 AM – 12:00 PM · Room 02",
        icon: "check",
        color: "success",
    },
    {
        title: "Faculty Meeting",
        time: "02:00 PM – 02:30 PM · Meeting Room",
        icon: "alert",
        color: "warning",
    },
];
