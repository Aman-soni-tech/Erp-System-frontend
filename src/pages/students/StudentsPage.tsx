
import { useMemo, useState } from "react";
import {
    useMutation,
    useQuery,
    useQueryClient,
} from "@tanstack/react-query";
import {
    Alert,
    Avatar,
    Box,
    Button,
    Chip,
    CircularProgress,
    InputAdornment,
    MenuItem,
    Paper,
    Stack,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    TextField,
    Typography,
} from "@mui/material";
import {
    Plus,
    Search,
    Users,
    UserCheck,
    UserX,
    SlidersHorizontal,
} from "lucide-react";
import axios from "axios";

import StudentForm, {
    type StudentFormData,
} from "./components/StudentForm";
import studentService, {
    type Student,
    type StudentRequest,
} from "../../services/studentService";

export default function StudentsPage() {
    const queryClient = useQueryClient();

    const [search, setSearch] = useState("");
    const [statusFilter, setStatusFilter] = useState("ALL");
    const [showForm, setShowForm] = useState(false);

    const {
        data: students = [],
        isLoading,
        isError,
        error,
    } = useQuery({
        queryKey: ["students"],
        queryFn: studentService.getStudents,
    });

    const createMutation = useMutation({
        mutationFn: (data: StudentRequest) =>
            studentService.createStudent(data),

        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: ["students"],
            });

            setShowForm(false);
        },
    });

    const filteredStudents = useMemo(() => {
        return students.filter((student) => {
            const matchesSearch = [
                student.fullName,
                student.admissionNumber,
                student.mobileNumber ?? "",
                student.course ?? "",
                student.batch ?? "",
            ]
                .join(" ")
                .toLowerCase()
                .includes(search.toLowerCase());

            const matchesStatus =
                statusFilter === "ALL" ||
                student.status === statusFilter;

            return matchesSearch && matchesStatus;
        });
    }, [students, search, statusFilter]);

    const activeCount = students.filter(
        (student) => student.status === "ACTIVE"
    ).length;

    const inactiveCount = students.filter(
        (student) => student.status === "INACTIVE"
    ).length;

    const handleAddStudent = (data: StudentFormData) => {
        const request: StudentRequest = {
            admissionNumber: data.admissionNumber.trim(),
            fullName: data.fullName.trim(),
            fatherName: data.fatherName || undefined,
            motherName: data.motherName || undefined,
            dateOfBirth: data.dateOfBirth || undefined,
            gender: data.gender || undefined,
            mobileNumber: data.mobileNumber || undefined,
            email: data.email || undefined,
            address: data.address || undefined,
            courseId: data.courseId
                ? Number(data.courseId)
                : undefined,
            batchId: data.batchId
                ? Number(data.batchId)
                : undefined,
            admissionDate: data.admissionDate || undefined,
            status: data.status,
        };

        createMutation.mutate(request);
    };

    const getErrorMessage = () => {
        if (axios.isAxiosError(error)) {
            if (error.response?.status === 401) {
                return "Login required. Please sign in before accessing students.";
            }

            if (error.response?.status === 403) {
                return "You do not have permission to access students.";
            }

            return (
                error.response?.data?.message ||
                error.message ||
                "Unable to load students."
            );
        }

        return "Unable to load students. Please try again.";
    };

    const getMutationError = () => {
        const mutationError = createMutation.error;

        if (axios.isAxiosError(mutationError)) {
            return (
                mutationError.response?.data?.message ||
                mutationError.message
            );
        }

        return "Unable to save student. Please try again.";
    };

    if (showForm) {
        return (
            <Box>
                {createMutation.isError && (
                    <Alert
                        severity="error"
                        sx={{ mb: 2 }}
                    >
                        {getMutationError()}
                    </Alert>
                )}

                <StudentForm
                    onCancel={() => {
                        setShowForm(false);
                        createMutation.reset();
                    }}
                    onSubmit={handleAddStudent}
                />

                {createMutation.isPending && (
                    <Box
                        sx={{
                            display: "flex",
                            alignItems: "center",
                            gap: 1,
                            mt: 2,
                        }}
                    >
                        <CircularProgress size={18} />
                        <Typography variant="body2" color="text.secondary">
                            Saving student...
                        </Typography>
                    </Box>
                )}
            </Box>
        );
    }

    return (
        <Box>
            <Stack
                direction={{ xs: "column", sm: "row" }}
                justifyContent="space-between"
                alignItems={{ xs: "flex-start", sm: "center" }}
                spacing={2}
                mb={3}
            >
                <Box>
                    <Typography variant="h5" fontWeight={700}>
                        Students
                    </Typography>
                    <Typography
                        color="text.secondary"
                        variant="body2"
                        mt={0.5}
                    >
                        Manage your institute's student records.
                    </Typography>
                </Box>

                <Button
                    variant="contained"
                    startIcon={<Plus size={18} />}
                    onClick={() => {
                        createMutation.reset();
                        setShowForm(true);
                    }}
                    sx={{
                        borderRadius: 2,
                        textTransform: "none",
                    }}
                >
                    Add Student
                </Button>
            </Stack>

            <Box
                sx={{
                    display: "grid",
                    gridTemplateColumns: {
                        xs: "1fr",
                        sm: "repeat(3, 1fr)",
                    },
                    gap: 2,
                    mb: 3,
                }}
            >
                {[
                    {
                        label: "Total Students",
                        value: students.length,
                        icon: <Users size={20} />,
                    },
                    {
                        label: "Active Students",
                        value: activeCount,
                        icon: <UserCheck size={20} />,
                    },
                    {
                        label: "Inactive Students",
                        value: inactiveCount,
                        icon: <UserX size={20} />,
                    },
                ].map((item) => (
                    <Paper
                        key={item.label}
                        variant="outlined"
                        sx={{ p: 2.5, borderRadius: 3 }}
                    >
                        <Stack
                            direction="row"
                            justifyContent="space-between"
                            alignItems="center"
                        >
                            <Box>
                                <Typography
                                    variant="body2"
                                    color="text.secondary"
                                >
                                    {item.label}
                                </Typography>
                                <Typography
                                    variant="h4"
                                    fontWeight={700}
                                    mt={1}
                                >
                                    {item.value}
                                </Typography>
                            </Box>

                            <Box
                                sx={{
                                    p: 1.5,
                                    borderRadius: 2,
                                    color: "primary.main",
                                    bgcolor: "rgba(168,203,184,0.10)",
                                }}
                            >
                                {item.icon}
                            </Box>
                        </Stack>
                    </Paper>
                ))}
            </Box>

            <Paper
                variant="outlined"
                sx={{ borderRadius: 3, overflow: "hidden" }}
            >
                <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={2}
                    justifyContent="space-between"
                    alignItems={{ xs: "stretch", sm: "center" }}
                    sx={{ p: 2.5 }}
                >
                    <Box>
                        <Typography fontWeight={700}>
                            All Students
                        </Typography>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                        >
                            Student directory and admission records
                        </Typography>
                    </Box>

                    <Stack
                        direction={{ xs: "column", sm: "row" }}
                        spacing={1.5}
                    >
                        <TextField
                            size="small"
                            placeholder="Search students..."
                            value={search}
                            onChange={(event) =>
                                setSearch(event.target.value)
                            }
                            sx={{ minWidth: { sm: 230 } }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search size={17} />
                                    </InputAdornment>
                                ),
                            }}
                        />

                        <TextField
                            select
                            size="small"
                            value={statusFilter}
                            onChange={(event) =>
                                setStatusFilter(event.target.value)
                            }
                            sx={{ minWidth: 145 }}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <SlidersHorizontal size={16} />
                                    </InputAdornment>
                                ),
                            }}
                        >
                            <MenuItem value="ALL">All Status</MenuItem>
                            <MenuItem value="ACTIVE">Active</MenuItem>
                            <MenuItem value="INACTIVE">Inactive</MenuItem>
                        </TextField>
                    </Stack>
                </Stack>

                {isLoading ? (
                    <Box
                        sx={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            py: 7,
                        }}
                    >
                        <CircularProgress size={28} />
                    </Box>
                ) : isError ? (
                    <Box sx={{ p: 2.5 }}>
                        <Alert severity="error">
                            {getErrorMessage()}
                        </Alert>
                    </Box>
                ) : (
                    <>
                        <TableContainer>
                            <Table sx={{ minWidth: 750 }}>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Student</TableCell>
                                        <TableCell>Admission ID</TableCell>
                                        <TableCell>Course & Batch</TableCell>
                                        <TableCell>Mobile</TableCell>
                                        <TableCell>Status</TableCell>
                                    </TableRow>
                                </TableHead>

                                <TableBody>
                                    {filteredStudents.map(
                                        (student: Student) => (
                                            <TableRow
                                                key={student.id}
                                                hover
                                                sx={{
                                                    "&:last-child td": {
                                                        borderBottom: 0,
                                                    },
                                                }}
                                            >
                                                <TableCell>
                                                    <Stack
                                                        direction="row"
                                                        spacing={1.5}
                                                        alignItems="center"
                                                    >
                                                        <Avatar
                                                            sx={{
                                                                width: 36,
                                                                height: 36,
                                                                bgcolor:
                                                                    "rgba(168,203,184,0.15)",
                                                                color: "primary.main",
                                                                fontSize: 14,
                                                            }}
                                                        >
                                                            {student.fullName
                                                                .split(" ")
                                                                .map((part) => part[0])
                                                                .join("")
                                                                .slice(0, 2)}
                                                        </Avatar>

                                                        <Typography
                                                            variant="body2"
                                                            fontWeight={600}
                                                        >
                                                            {student.fullName}
                                                        </Typography>
                                                    </Stack>
                                                </TableCell>

                                                <TableCell>
                                                    {student.admissionNumber}
                                                </TableCell>

                                                <TableCell>
                                                    <Typography variant="body2">
                                                        {student.course ||
                                                            (student.courseId
                                                                ? `Course ID: ${student.courseId}`
                                                                : "Not assigned")}
                                                    </Typography>

                                                    <Typography
                                                        variant="caption"
                                                        color="text.secondary"
                                                    >
                                                        {student.batch ||
                                                            (student.batchId
                                                                ? `Batch ID: ${student.batchId}`
                                                                : "Not assigned")}
                                                    </Typography>
                                                </TableCell>

                                                <TableCell>
                                                    {student.mobileNumber || "—"}
                                                </TableCell>

                                                <TableCell>
                                                    <Chip
                                                        size="small"
                                                        label={student.status}
                                                        color={
                                                            student.status === "ACTIVE"
                                                                ? "success"
                                                                : "default"
                                                        }
                                                        variant="outlined"
                                                    />
                                                </TableCell>
                                            </TableRow>
                                        )
                                    )}

                                    {filteredStudents.length === 0 && (
                                        <TableRow>
                                            <TableCell
                                                colSpan={5}
                                                align="center"
                                            >
                                                <Typography
                                                    color="text.secondary"
                                                    py={4}
                                                >
                                                    No students found.
                                                </Typography>
                                            </TableCell>
                                        </TableRow>
                                    )}
                                </TableBody>
                            </Table>
                        </TableContainer>

                        <Box sx={{ px: 2.5, py: 1.5 }}>
                            <Typography
                                variant="caption"
                                color="text.secondary"
                            >
                                Showing {filteredStudents.length} of{" "}
                                {students.length} students
                            </Typography>
                        </Box>
                    </>
                )}
            </Paper>
        </Box>
    );
}
