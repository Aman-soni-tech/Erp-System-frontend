
import {
    Avatar,
    Box,
    Divider,
    List,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Typography,
} from "@mui/material";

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
    MoreHorizontal,
} from "lucide-react";

import type { LucideIcon } from "lucide-react";

type AppSidebarProps = {
    activePage: string;
    onNavigate: (label: string) => void;
};

const navigation: { label: string; icon: LucideIcon }[] = [
    { label: "Today", icon: LayoutDashboard },
    { label: "Students", icon: Users },
    { label: "Admissions", icon: UserPlus },
    { label: "Attendance", icon: CalendarCheck },
    { label: "Fees", icon: Wallet },
    { label: "Courses & Batches", icon: BookOpen },
    { label: "Tests & Results", icon: ClipboardList },
    { label: "Teachers", icon: GraduationCap },
    { label: "Reports", icon: BarChart3 },
    { label: "Settings", icon: Settings },
];

function AppSidebar({ activePage, onNavigate }: AppSidebarProps) {
    return (
        <Box
            sx={{
                height: "100%",
                display: "flex",
                flexDirection: "column",
                bgcolor: "#1D3327",
                color: "#E8F0EA",
            }}
        >
            <Box
                sx={{
                    px: 3,
                    py: 3,
                    display: "flex",
                    alignItems: "center",
                    gap: 1.5,
                }}
            >
                <Box
                    sx={{
                        width: 40,
                        height: 40,
                        flexShrink: 0,
                        borderRadius: "12px",
                        bgcolor: "#B5D5C2",
                        color: "#14251D",
                        display: "grid",
                        placeItems: "center",
                    }}
                >
                    <GraduationCap size={23} />
                </Box>

                <Box>
                    <Typography
                        sx={{
                            fontSize: 18,
                            fontWeight: 750,
                            letterSpacing: -0.4,
                        }}
                    >
                        EduDesk
                    </Typography>

                    <Typography
                        sx={{
                            fontSize: 10,
                            color: "#B0C1B5",
                            letterSpacing: 1.4,
                            mt: 0.3,
                        }}
                    >
                        INSTITUTE OS
                    </Typography>
                </Box>
            </Box>

            <Box sx={{ px: 2, pb: 2.5 }}>
                <Box
                    sx={{
                        p: 1.5,
                        border: "1px solid rgba(181,213,194,0.16)",
                        borderRadius: 3,
                        display: "flex",
                        alignItems: "center",
                        gap: 1.2,
                    }}
                >
                    <Avatar
                        sx={{
                            width: 36,
                            height: 36,
                            bgcolor: "#345443",
                            color: "#D0E5D7",
                            fontSize: 12,
                        }}
                    >
                        ED
                    </Avatar>

                    <Box sx={{ minWidth: 0, flex: 1 }}>
                        <Typography sx={{ fontSize: 12, fontWeight: 650 }} noWrap>
                            EduDesk Institute
                        </Typography>

                        <Typography
                            sx={{
                                fontSize: 10.5,
                                color: "#B0C1B5",
                                mt: 0.3,
                            }}
                        >
                            Institute Admin
                        </Typography>
                    </Box>

                    <MoreHorizontal size={18} color="#B0C1B5" />
                </Box>
            </Box>

            <Typography
                sx={{
                    px: 3,
                    pt: 1,
                    pb: 1.5,
                    fontSize: 10,
                    color: "#91A99A",
                    letterSpacing: 1.5,
                    fontWeight: 700,
                }}
            >
                WORKSPACE
            </Typography>

            <List sx={{ px: 1.5, py: 0, flex: 1 }}>
                {navigation.map((item) => {
                    const Icon = item.icon;
                    const selected = activePage === item.label;

                    return (
                        <ListItemButton
                            key={item.label}
                            selected={selected}
                            onClick={() => onNavigate(item.label)}
                            sx={{
                                minHeight: 44,
                                mb: 0.6,
                                px: 1.8,
                                borderRadius: 2.5,
                                color: selected ? "#D0E5D7" : "#B0C1B5",
                                "&.Mui-selected": {
                                    bgcolor: "rgba(181,213,194,0.15)",
                                    color: "#D0E5D7",
                                },
                                "&.Mui-selected:hover": {
                                    bgcolor: "rgba(181,213,194,0.20)",
                                },
                                "&:hover": {
                                    bgcolor: "rgba(181,213,194,0.08)",
                                },
                            }}
                        >
                            <ListItemIcon
                                sx={{
                                    minWidth: 37,
                                    color: "inherit",
                                }}
                            >
                                <Icon size={18} strokeWidth={1.8} />
                            </ListItemIcon>

                            <ListItemText
                                primary={item.label}
                                slotProps={{
                                    primary: {
                                        sx: {
                                            fontSize: 12.5,
                                            fontWeight: selected ? 650 : 450,
                                        },
                                    },
                                }}
                            />

                            {item.label === "Admissions" && (
                                <Box
                                    sx={{
                                        width: 6,
                                        height: 6,
                                        borderRadius: "50%",
                                        bgcolor: "#B5D5C2",
                                    }}
                                />
                            )}
                        </ListItemButton>
                    );
                })}
            </List>

            <Box sx={{ p: 2.5 }}>
                <Divider
                    sx={{
                        borderColor: "rgba(181,213,194,0.15)",
                        mb: 2,
                    }}
                />

                <Typography
                    sx={{
                        fontSize: 10,
                        color: "#91A99A",
                        letterSpacing: 1,
                    }}
                >
                    EDUDESK
                </Typography>

                <Typography
                    sx={{
                        fontSize: 10.5,
                        color: "#91A99A",
                        mt: 0.7,
                    }}
                >
                    Version 1.0 · Institute workspace
                </Typography>
            </Box>
        </Box>
    );
}

export default AppSidebar;
