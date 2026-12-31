
import { useState } from "react";
import {
    Box,
    Drawer,
    useMediaQuery,
    useTheme,
} from "@mui/material";
import {
    Navigate,
    Route,
    Routes,
    useLocation,
    useNavigate,
} from "react-router-dom";

import AppSidebar from "./components/layout/AppSidebar";
import AppHeader from "./components/layout/AppHeader";
import DashboardPage from "./pages/dashboard/DashboardPage";
import StudentsPage from "./pages/students/StudentsPage";
import LoginPage from "./pages/auth/LoginPage";

const pageRoutes: Record<string, string> = {
    Today: "/dashboard",
    Students: "/students",
    Admissions: "/admissions",
    Attendance: "/attendance",
    Fees: "/fees",
    "Courses & Batches": "/courses",
    "Tests & Results": "/tests",
    Teachers: "/teachers",
    Reports: "/reports",
    Settings: "/settings",
};

const routeTitles: Record<string, string> = Object.fromEntries(
    Object.entries(pageRoutes).map(([title, path]) => [path, title])
);

function ModulePlaceholder({ title }: { title: string }) {
    return (
        <Box>
            <Box component="h2" sx={{ fontSize: 24, fontWeight: 700 }}>
                {title}
            </Box>
            <Box color="text.secondary">
                This module is being prepared.
            </Box>
        </Box>
    );
}

export default function App() {
    const theme = useTheme();
    const isMobile = useMediaQuery(theme.breakpoints.down("md"));

    const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

    const navigate = useNavigate();
    const location = useLocation();

    // Check whether the user has a saved login token.
    const isAuthenticated = Boolean(
        localStorage.getItem("edudesk_token")
    );

    // Show only the login page when the user is not authenticated.
    if (!isAuthenticated) {
        return (
            <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route
                    path="*"
                    element={<Navigate to="/login" replace />}
                />
            </Routes>
        );
    }

    // Logged-in users should not see the login page again.
    if (location.pathname === "/login") {
        return <Navigate to="/dashboard" replace />;
    }

    const activePage = routeTitles[location.pathname] || "Today";

    const handleNavigation = (label: string) => {
        const path = pageRoutes[label];

        if (path) {
            navigate(path);
        }

        setMobileDrawerOpen(false);
    };

    const sidebar = (
        <AppSidebar
            activePage={activePage}
            onNavigate={handleNavigation}
        />
    );

    return (
        <Box
            sx={{
                display: "flex",
                height: "100vh",
                width: "100%",
                overflow: "hidden",
            }}
        >
            {isMobile ? (
                <Drawer
                    open={mobileDrawerOpen}
                    onClose={() => setMobileDrawerOpen(false)}
                    sx={{
                        "& .MuiDrawer-paper": {
                            width: 260,
                            bgcolor: "background.paper",
                            borderRight: "1px solid",
                            borderColor: "divider",
                        },
                    }}
                >
                    {sidebar}
                </Drawer>
            ) : (
                <Drawer
                    variant="permanent"
                    sx={{
                        width: 260,
                        flexShrink: 0,
                        "& .MuiDrawer-paper": {
                            width: 260,
                            boxSizing: "border-box",
                            bgcolor: "background.paper",
                            borderRight: "1px solid",
                            borderColor: "divider",
                        },
                    }}
                >
                    {sidebar}
                </Drawer>
            )}

            <Box
                sx={{
                    display: "flex",
                    flexDirection: "column",
                    flexGrow: 1,
                    minWidth: 0,
                    height: "100%",
                    overflow: "hidden",
                }}
            >
                <Box sx={{ flexShrink: 0 }}>
                    <AppHeader
                        title={activePage}
                        isMobile={isMobile}
                        onMenuClick={() => setMobileDrawerOpen(true)}
                    />
                </Box>

                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        minHeight: 0,
                        overflowY: "auto",
                        overflowX: "hidden",
                        p: { xs: 2, sm: 3, md: 4 },
                        width: "100%",
                        boxSizing: "border-box",
                    }}
                >
                    <Box sx={{ maxWidth: 1600, mx: "auto", width: "100%" }}>
                        <Routes>
                            <Route
                                path="/"
                                element={<Navigate to="/dashboard" replace />}
                            />

                            <Route
                                path="/dashboard"
                                element={<DashboardPage />}
                            />

                            <Route
                                path="/students"
                                element={<StudentsPage />}
                            />

                            <Route
                                path="/admissions"
                                element={<ModulePlaceholder title="Admissions" />}
                            />

                            <Route
                                path="/attendance"
                                element={<ModulePlaceholder title="Attendance" />}
                            />

                            <Route
                                path="/fees"
                                element={<ModulePlaceholder title="Fees" />}
                            />

                            <Route
                                path="/courses"
                                element={<ModulePlaceholder title="Courses & Batches" />}
                            />

                            <Route
                                path="/tests"
                                element={<ModulePlaceholder title="Tests & Results" />}
                            />

                            <Route
                                path="/teachers"
                                element={<ModulePlaceholder title="Teachers" />}
                            />

                            <Route
                                path="/reports"
                                element={<ModulePlaceholder title="Reports" />}
                            />

                            <Route
                                path="/settings"
                                element={<ModulePlaceholder title="Settings" />}
                            />

                            <Route
                                path="*"
                                element={<Navigate to="/dashboard" replace />}
                            />
                        </Routes>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
}
