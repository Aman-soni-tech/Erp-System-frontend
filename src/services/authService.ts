
import api from "./api";

export interface LoginRequest {
    email: string;
    password: string;
}

export interface AuthResponse {
    token: string;
    userId: number;
    fullName: string;
    email: string;
    instituteId: number;
    role: string;
}

const authService = {
    login: async (credentials: LoginRequest): Promise<AuthResponse> => {
        const response = await api.post<AuthResponse>(
            "/auth/login",
            credentials
        );

        const authData = response.data;

        localStorage.setItem("edudesk_token", authData.token);
        localStorage.setItem("edudesk_user", JSON.stringify({
            userId: authData.userId,
            fullName: authData.fullName,
            email: authData.email,
            instituteId: authData.instituteId,
            role: authData.role,
        }));

        return authData;
    },

    logout: (): void => {
        localStorage.removeItem("edudesk_token");
        localStorage.removeItem("edudesk_user");
    },

    getCurrentUser: (): AuthResponse | null => {
        const user = localStorage.getItem("edudesk_user");

        if (!user) {
            return null;
        }

        try {
            return JSON.parse(user) as AuthResponse;
        } catch {
            localStorage.removeItem("edudesk_user");
            return null;
        }
    },
};

export default authService;
