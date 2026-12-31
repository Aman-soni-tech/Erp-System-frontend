
import { useState } from "react";
import {
    Box,
    Button,
    Divider,
    MenuItem,
    Paper,
    Stack,
    TextField,
    Typography,
} from "@mui/material";
import { ArrowLeft, Save } from "lucide-react";

export type StudentFormData = {
    admissionNumber: string;
    fullName: string;
    fatherName: string;
    motherName: string;
    dateOfBirth: string;
    gender: string;
    mobileNumber: string;
    email: string;
    address: string;
    courseId: string;
    batchId: string;
    admissionDate: string;
    status: string;
};

type StudentFormProps = {
    onCancel: () => void;
    onSubmit: (data: StudentFormData) => void;
};

const initialForm: StudentFormData = {
    admissionNumber: "",
    fullName: "",
    fatherName: "",
    motherName: "",
    dateOfBirth: "",
    gender: "",
    mobileNumber: "",
    email: "",
    address: "",
    courseId: "",
    batchId: "",
    admissionDate: new Date().toISOString().split("T")[0],
    status: "ACTIVE",
};

export default function StudentForm({
                                        onCancel,
                                        onSubmit,
                                    }: StudentFormProps) {
    const [form, setForm] = useState<StudentFormData>(initialForm);
    const [errors, setErrors] = useState<
        Partial<Record<keyof StudentFormData, string>>
    >({});

    const updateField = (
        field: keyof StudentFormData,
        value: string
    ) => {
        setForm((previous) => ({
            ...previous,
            [field]: value,
        }));

        setErrors((previous) => ({
            ...previous,
            [field]: "",
        }));
    };

    const validate = () => {
        const nextErrors: Partial<
            Record<keyof StudentFormData, string>
        > = {};

        if (!form.admissionNumber.trim()) {
            nextErrors.admissionNumber = "Admission number is required";
        }

        if (!form.fullName.trim()) {
            nextErrors.fullName = "Student name is required";
        }

        if (
            form.mobileNumber &&
            !/^[0-9]{10}$/.test(form.mobileNumber)
        ) {
            nextErrors.mobileNumber = "Enter a valid 10-digit mobile number";
        }

        if (
            form.email &&
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)
        ) {
            nextErrors.email = "Enter a valid email address";
        }

        if (
            form.dateOfBirth &&
            form.admissionDate &&
            form.dateOfBirth > form.admissionDate
        ) {
            nextErrors.dateOfBirth =
                "Date of birth cannot be after admission date";
        }

        setErrors(nextErrors);

        return Object.keys(nextErrors).length === 0;
    };

    const handleSubmit = () => {
        if (validate()) {
            onSubmit(form);
        }
    };

    return (
        <Box>
            <Stack
                direction="row"
                alignItems="center"
                spacing={2}
                mb={3}
            >
                <Button
                    variant="outlined"
                    onClick={onCancel}
                    sx={{ minWidth: 42, px: 1 }}
                >
                    <ArrowLeft size={18} />
                </Button>

                <Box>
                    <Typography variant="h5" fontWeight={700}>
                        Add New Student
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                        Enter student admission details.
                    </Typography>
                </Box>
            </Stack>

            <Paper
                variant="outlined"
                sx={{ borderRadius: 3, p: { xs: 2, sm: 3 } }}
            >
                <Stack spacing={3}>
                    <Box>
                        <Typography fontWeight={700} mb={2}>
                            Admission Details
                        </Typography>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "repeat(2, 1fr)",
                                },
                                gap: 2,
                            }}
                        >
                            <TextField
                                label="Admission Number"
                                required
                                value={form.admissionNumber}
                                onChange={(e) =>
                                    updateField("admissionNumber", e.target.value)
                                }
                                error={!!errors.admissionNumber}
                                helperText={errors.admissionNumber}
                                fullWidth
                            />

                            <TextField
                                label="Admission Date"
                                type="date"
                                value={form.admissionDate}
                                onChange={(e) =>
                                    updateField("admissionDate", e.target.value)
                                }
                                slotProps={{
                                    inputLabel: { shrink: true },
                                }}
                                fullWidth
                            />
                        </Box>
                    </Box>

                    <Divider />

                    <Box>
                        <Typography fontWeight={700} mb={2}>
                            Personal Information
                        </Typography>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "repeat(2, 1fr)",
                                },
                                gap: 2,
                            }}
                        >
                            <TextField
                                label="Student Full Name"
                                required
                                value={form.fullName}
                                onChange={(e) =>
                                    updateField("fullName", e.target.value)
                                }
                                error={!!errors.fullName}
                                helperText={errors.fullName}
                                fullWidth
                            />

                            <TextField
                                label="Father's Name"
                                value={form.fatherName}
                                onChange={(e) =>
                                    updateField("fatherName", e.target.value)
                                }
                                fullWidth
                            />

                            <TextField
                                label="Mother's Name"
                                value={form.motherName}
                                onChange={(e) =>
                                    updateField("motherName", e.target.value)
                                }
                                fullWidth
                            />

                            <TextField
                                label="Date of Birth"
                                type="date"
                                value={form.dateOfBirth}
                                onChange={(e) =>
                                    updateField("dateOfBirth", e.target.value)
                                }
                                slotProps={{
                                    inputLabel: { shrink: true },
                                }}
                                error={!!errors.dateOfBirth}
                                helperText={errors.dateOfBirth}
                                fullWidth
                            />

                            <TextField
                                select
                                label="Gender"
                                value={form.gender}
                                onChange={(e) =>
                                    updateField("gender", e.target.value)
                                }
                                fullWidth
                            >
                                <MenuItem value="MALE">Male</MenuItem>
                                <MenuItem value="FEMALE">Female</MenuItem>
                                <MenuItem value="OTHER">Other</MenuItem>
                            </TextField>

                            <TextField
                                label="Mobile Number"
                                value={form.mobileNumber}
                                onChange={(e) =>
                                    updateField("mobileNumber", e.target.value)
                                }
                                error={!!errors.mobileNumber}
                                helperText={errors.mobileNumber}
                                inputProps={{ maxLength: 10 }}
                                fullWidth
                            />

                            <TextField
                                label="Email Address"
                                type="email"
                                value={form.email}
                                onChange={(e) =>
                                    updateField("email", e.target.value)
                                }
                                error={!!errors.email}
                                helperText={errors.email}
                                fullWidth
                            />

                            <TextField
                                select
                                label="Student Status"
                                value={form.status}
                                onChange={(e) =>
                                    updateField("status", e.target.value)
                                }
                                fullWidth
                            >
                                <MenuItem value="ACTIVE">Active</MenuItem>
                                <MenuItem value="INACTIVE">Inactive</MenuItem>
                            </TextField>

                            <TextField
                                label="Address"
                                value={form.address}
                                onChange={(e) =>
                                    updateField("address", e.target.value)
                                }
                                multiline
                                minRows={2}
                                sx={{ gridColumn: { sm: "span 2" } }}
                                fullWidth
                            />
                        </Box>
                    </Box>

                    <Divider />

                    <Box>
                        <Typography fontWeight={700} mb={2}>
                            Course & Batch
                        </Typography>

                        <Box
                            sx={{
                                display: "grid",
                                gridTemplateColumns: {
                                    xs: "1fr",
                                    sm: "repeat(2, 1fr)",
                                },
                                gap: 2,
                            }}
                        >
                            <TextField
                                label="Course ID"
                                type="number"
                                value={form.courseId}
                                onChange={(e) =>
                                    updateField("courseId", e.target.value)
                                }
                                helperText="Course selection will be connected to the backend."
                                fullWidth
                            />

                            <TextField
                                label="Batch ID"
                                type="number"
                                value={form.batchId}
                                onChange={(e) =>
                                    updateField("batchId", e.target.value)
                                }
                                helperText="Batch must belong to the selected course."
                                fullWidth
                            />
                        </Box>
                    </Box>

                    <Divider />

                    <Stack
                        direction={{ xs: "column-reverse", sm: "row" }}
                        justifyContent="flex-end"
                        spacing={1.5}
                    >
                        <Button
                            variant="outlined"
                            onClick={onCancel}
                        >
                            Cancel
                        </Button>

                        <Button
                            variant="contained"
                            startIcon={<Save size={17} />}
                            onClick={handleSubmit}
                        >
                            Save Student
                        </Button>
                    </Stack>
                </Stack>
            </Paper>
        </Box>
    );
}
