
import api from "./api";

export interface Student {
    id: number;
    instituteId: number;
    courseId: number | null;
    batchId: number | null;
    admissionNumber: string;
    fullName: string;
    fatherName?: string;
    motherName?: string;
    dateOfBirth?: string;
    gender?: string;
    mobileNumber?: string;
    email?: string;
    address?: string;
    course?: string;
    batch?: string;
    admissionDate?: string;
    status: string;
}

export interface StudentRequest {
    admissionNumber: string;
    fullName: string;
    fatherName?: string;
    motherName?: string;
    dateOfBirth?: string;
    gender?: string;
    mobileNumber?: string;
    email?: string;
    address?: string;
    courseId?: number;
    batchId?: number;
    admissionDate?: string;
    status: string;
}

const studentService = {
    getStudents: async (): Promise<Student[]> => {
        const response = await api.get<Student[]>("/students");
        return response.data;
    },

    getStudentById: async (id: number): Promise<Student> => {
        const response = await api.get<Student>(`/students/${id}`);
        return response.data;
    },

    createStudent: async (
        student: StudentRequest
    ): Promise<Student> => {
        const response = await api.post<Student>("/students", student);
        return response.data;
    },

    updateStudent: async (
        id: number,
        student: StudentRequest
    ): Promise<Student> => {
        const response = await api.put<Student>(
            `/students/${id}`,
            student
        );
        return response.data;
    },

    deleteStudent: async (id: number): Promise<void> => {
        await api.delete(`/students/${id}`);
    },
};

export default studentService;
