
import {
    Box,
    Typography,
    Button,
    Card,
    CardContent,
    Grid,
    Divider,
    Chip,
    Stack,
    LinearProgress,
    Avatar,
} from "@mui/material";

import {
    Users,
    CalendarCheck,
    Wallet,
    GraduationCap,
    UserPlus,
    ClipboardList,
    ArrowUpRight,
    Clock3,
    CheckCircle2,
    AlertCircle,
    Plus,
} from "lucide-react";

import StatCard from "./components/StatCard";

const activities = [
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

const sectionTitle = {
    fontSize: 14,
    fontWeight: 650,
    letterSpacing: "-0.2px",
    lineHeight: 1.4,
};

const sectionSubtitle = {
    fontSize: 11.5,
    color: "text.secondary",
    mt: 0.6,
    lineHeight: 1.5,
};

function DashboardPage() {
    return (
        <Box>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                sx={{ mb: 4 }}
            >
                <Box>
                    <Typography
                        variant="h5"
                        sx={{
                            fontWeight: 700,
                            letterSpacing: -0.7,
                            lineHeight: 1.3,
                        }}
                    >
                        Good morning, Admin
                    </Typography>

                    <Typography sx={{ fontSize: 12, mt: 0.8 }} color="text.secondary">
                        Here's what's happening at your institute today.
                    </Typography>
                </Box>

                <Button
                    startIcon={<Plus size={16} />}
                    variant="contained"
                    size="medium"
                    sx={{ minHeight: 42, px: 2.5 }}
                >
                    Add student
                </Button>
            </Stack>

            <Grid container spacing={2.5}>
                <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
                    <StatCard
                        title="Total students"
                        value="1,248"
                        subtitle="vs last month"
                        trend="+8.2%"
                        icon={Users}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
                    <StatCard
                        title="Today's attendance"
                        value="92.4%"
                        subtitle="vs yesterday"
                        trend="+2.4%"
                        icon={CalendarCheck}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
                    <StatCard
                        title="Fees collected"
                        value="₹4.85L"
                        subtitle="this month"
                        trend="+12.5%"
                        icon={Wallet}
                    />
                </Grid>

                <Grid size={{ xs: 12, sm: 6, xl: 3 }}>
                    <StatCard
                        title="Active teachers"
                        value="36"
                        subtitle="across all batches"
                        trend="2 new"
                        icon={GraduationCap}
                    />
                </Grid>
            </Grid>

            <Grid container spacing={2.5} sx={{ mt: 0.5 }}>
                <Grid size={{ xs: 12, lg: 7 }}>
                    <Card sx={{ height: "100%" }}>
                        <CardContent sx={{ p: { xs: 2.5, sm: 3 }, "&:last-child": { pb: 3 } }}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ mb: 3 }}
                            >
                                <Box>
                                    <Typography sx={sectionTitle}>
                                        Attendance overview
                                    </Typography>
                                    <Typography sx={sectionSubtitle}>
                                        Student attendance for today
                                    </Typography>
                                </Box>
                                <Chip label="Today" size="small" variant="outlined" />
                            </Stack>

                            <Stack direction="row" alignItems="baseline" spacing={1}>
                                <Typography
                                    sx={{
                                        fontSize: 34,
                                        fontWeight: 700,
                                        letterSpacing: -1.5,
                                        lineHeight: 1.2,
                                    }}
                                >
                                    92.4%
                                </Typography>
                                <Typography
                                    sx={{ fontSize: 11, fontWeight: 600 }}
                                    color="success.main"
                                >
                                    On track
                                </Typography>
                            </Stack>

                            <LinearProgress
                                variant="determinate"
                                value={92.4}
                                sx={{
                                    height: 9,
                                    borderRadius: 5,
                                    mt: 2.2,
                                    mb: 3.2,
                                    bgcolor: "rgba(181,213,194,0.12)",
                                    "& .MuiLinearProgress-bar": {
                                        borderRadius: 5,
                                    },
                                }}
                            />

                            <Grid container spacing={2.5}>
                                {[
                                    { label: "Present", count: "1,154", color: "#83B99A" },
                                    { label: "Absent", count: "64", color: "#D98282" },
                                    { label: "Late", count: "18", color: "#D5B77D" },
                                    { label: "On leave", count: "12", color: "#8FA6B9" },
                                ].map((item) => (
                                    <Grid size={{ xs: 6, sm: 3 }} key={item.label}>
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={0.8}
                                            sx={{ mb: 1 }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 8,
                                                    height: 8,
                                                    flexShrink: 0,
                                                    borderRadius: "50%",
                                                    bgcolor: item.color,
                                                }}
                                            />
                                            <Typography
                                                sx={{ fontSize: 11.5 }}
                                                color="text.secondary"
                                            >
                                                {item.label}
                                            </Typography>
                                        </Stack>

                                        <Typography
                                            sx={{
                                                fontSize: 20,
                                                fontWeight: 650,
                                                lineHeight: 1.3,
                                            }}
                                        >
                                            {item.count}
                                        </Typography>
                                    </Grid>
                                ))}
                            </Grid>
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, lg: 5 }}>
                    <Card sx={{ height: "100%" }}>
                        <CardContent sx={{ p: { xs: 2.5, sm: 3 }, "&:last-child": { pb: 3 } }}>
                            <Box sx={{ mb: 2 }}>
                                <Typography sx={sectionTitle}>
                                    Quick overview
                                </Typography>
                                <Typography sx={sectionSubtitle}>
                                    Institute activity
                                </Typography>
                            </Box>

                            {[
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
                            ].map((item, index) => {
                                const Icon = item.icon;

                                return (
                                    <Box key={item.label}>
                                        <Stack
                                            direction="row"
                                            alignItems="center"
                                            spacing={1.8}
                                            sx={{ py: 1.8 }}
                                        >
                                            <Box
                                                sx={{
                                                    width: 40,
                                                    height: 40,
                                                    flexShrink: 0,
                                                    borderRadius: 2.5,
                                                    bgcolor: "rgba(181,213,194,0.10)",
                                                    display: "grid",
                                                    placeItems: "center",
                                                    color: item.color,
                                                }}
                                            >
                                                <Icon size={18} />
                                            </Box>

                                            <Box sx={{ flex: 1, minWidth: 0 }}>
                                                <Typography
                                                    sx={{ fontSize: 11.5, lineHeight: 1.4 }}
                                                    color="text.secondary"
                                                >
                                                    {item.label}
                                                </Typography>
                                                <Typography
                                                    sx={{
                                                        fontSize: 17,
                                                        fontWeight: 650,
                                                        mt: 0.5,
                                                        lineHeight: 1.3,
                                                    }}
                                                >
                                                    {item.value}
                                                </Typography>
                                            </Box>

                                            <ArrowUpRight size={17} color="#91A99A" />
                                        </Stack>

                                        {index !== 2 && <Divider />}
                                    </Box>
                                );
                            })}
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, lg: 7 }}>
                    <Card sx={{ height: "100%" }}>
                        <CardContent sx={{ p: { xs: 2.5, sm: 3 }, "&:last-child": { pb: 3 } }}>
                            <Stack
                                direction="row"
                                justifyContent="space-between"
                                alignItems="center"
                                sx={{ mb: 2 }}
                            >
                                <Box>
                                    <Typography sx={sectionTitle}>
                                        Recent activity
                                    </Typography>
                                    <Typography sx={sectionSubtitle}>
                                        Latest updates from your institute
                                    </Typography>
                                </Box>
                                <Button size="small" color="primary">
                                    View all
                                </Button>
                            </Stack>

                            {activities.map((activity, index) => (
                                <Box key={activity.name}>
                                    <Stack
                                        direction="row"
                                        alignItems="center"
                                        spacing={1.8}
                                        sx={{ py: 1.8 }}
                                    >
                                        <Avatar
                                            sx={{
                                                width: 40,
                                                height: 40,
                                                flexShrink: 0,
                                                bgcolor: "rgba(181,213,194,0.12)",
                                                color: "primary.main",
                                                fontSize: 11,
                                                fontWeight: 650,
                                            }}
                                        >
                                            {activity.name
                                                .split(" ")
                                                .map((part) => part[0])
                                                .join("")}
                                        </Avatar>

                                        <Box sx={{ flex: 1, minWidth: 0 }}>
                                            <Typography
                                                sx={{
                                                    fontSize: 12,
                                                    fontWeight: 650,
                                                    lineHeight: 1.4,
                                                }}
                                            >
                                                {activity.name}
                                            </Typography>
                                            <Typography
                                                sx={{ fontSize: 11, mt: 0.5, lineHeight: 1.5 }}
                                                color="text.secondary"
                                            >
                                                {activity.detail}
                                            </Typography>
                                        </Box>

                                        <Box sx={{ textAlign: "right", flexShrink: 0 }}>
                                            <Typography
                                                sx={{ fontSize: 10.5, mb: 0.7 }}
                                                color="text.secondary"
                                            >
                                                {activity.time}
                                            </Typography>
                                            <Chip
                                                label={activity.status}
                                                size="small"
                                                sx={{
                                                    height: 22,
                                                    fontSize: 9.5,
                                                    fontWeight: 600,
                                                    color: activity.color,
                                                    bgcolor: `${activity.color}18`,
                                                }}
                                            />
                                        </Box>
                                    </Stack>

                                    {index !== activities.length - 1 && <Divider />}
                                </Box>
                            ))}
                        </CardContent>
                    </Card>
                </Grid>

                <Grid size={{ xs: 12, lg: 5 }}>
                    <Card sx={{ height: "100%" }}>
                        <CardContent sx={{ p: { xs: 2.5, sm: 3 }, "&:last-child": { pb: 3 } }}>
                            <Typography sx={sectionTitle}>
                                Today's schedule
                            </Typography>
                            <Typography sx={{ ...sectionSubtitle, mb: 2.5 }}>
                                Upcoming institute activities
                            </Typography>

                            <Stack spacing={2.2}>
                                <Stack
                                    direction="row"
                                    spacing={1.8}
                                    alignItems="flex-start"
                                >
                                    <Box sx={{ pt: 0.2, color: "primary.main" }}>
                                        <Clock3 size={18} />
                                    </Box>
                                    <Box>
                                        <Typography sx={{ fontSize: 12, fontWeight: 650 }}>
                                            JEE Morning Batch
                                        </Typography>
                                        <Typography
                                            sx={{ fontSize: 11, mt: 0.6 }}
                                            color="text.secondary"
                                        >
                                            08:00 AM – 10:00 AM · Room 01
                                        </Typography>
                                    </Box>
                                </Stack>

                                <Divider />

                                <Stack
                                    direction="row"
                                    spacing={1.8}
                                    alignItems="flex-start"
                                >
                                    <Box sx={{ pt: 0.2, color: "success.main" }}>
                                        <CheckCircle2 size={18} />
                                    </Box>
                                    <Box>
                                        <Typography sx={{ fontSize: 12, fontWeight: 650 }}>
                                            Mathematics Test
                                        </Typography>
                                        <Typography
                                            sx={{ fontSize: 11, mt: 0.6 }}
                                            color="text.secondary"
                                        >
                                            11:00 AM – 12:00 PM · Room 02
                                        </Typography>
                                    </Box>
                                </Stack>

                                <Divider />

                                <Stack
                                    direction="row"
                                    spacing={1.8}
                                    alignItems="flex-start"
                                >
                                    <Box sx={{ pt: 0.2, color: "warning.main" }}>
                                        <AlertCircle size={18} />
                                    </Box>
                                    <Box>
                                        <Typography sx={{ fontSize: 12, fontWeight: 650 }}>
                                            Faculty Meeting
                                        </Typography>
                                        <Typography
                                            sx={{ fontSize: 11, mt: 0.6 }}
                                            color="text.secondary"
                                        >
                                            02:00 PM – 02:30 PM · Meeting Room
                                        </Typography>
                                    </Box>
                                </Stack>
                            </Stack>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>

            <Typography
                sx={{
                    textAlign: "center",
                    fontSize: 10.5,
                    color: "text.secondary",
                    mt: 4,
                }}
            >
                EduDesk · Your institute, organised.
            </Typography>
        </Box>
    );
}

export default DashboardPage;
