import { Button } from '@/components/ui/button';
import { Chrome } from "lucide-react";
import { toast } from 'sonner';
import { useGoogleLogin } from '@react-oauth/google';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { BACKEND_URL } from '@/lib/constants';
import { useAuth } from '@/components/providers/auth-provider';

interface GoogleLoginButtonProps {
    text?: string;
    className?: string;
    variant?: "default" | "destructive" | "outline" | "secondary" | "ghost" | "link";
    minimal?: boolean;
}

export default function GoogleLoginButton({
    text = "Continue with Google",
    className = "",
    variant = "outline",
    minimal = false
}: GoogleLoginButtonProps) {
    const router = useRouter();
    const { login: authLogin } = useAuth();

    const login = useGoogleLogin({
        flow: 'auth-code',
        onSuccess: async (codeResponse) => {
            try {

                const response = await axios.post(`${BACKEND_URL}/auth/google/verify`, {
                    code: codeResponse.code,
                });

                if (response.data.token) {
                    // Update global auth state
                    authLogin(response.data.token, response.data.user);

                    toast.success("Login successful!");
                    router.push('/creator-studio'); // Redirect to a protected route
                } else {
                    toast.error("Login failed: No token received");
                }
            } catch (error) {
                console.error("Login verification error:", error);
                toast.error("Failed to verify login with server");
            }
        },
        onError: () => {
            toast.error("Google Login Failed");
        }
    });

    return (
        <Button
            variant={variant}
            onClick={() => login()}
            className={`flex items-center justify-center gap-3 transition-all w-full ${className}`}
        >
            <Chrome className="w-5 h-5 text-blue-600" />
            {!minimal && <span className="text-base font-medium">{text}</span>}
            {minimal && <span className="sr-only">{text}</span>}
        </Button>
    );
}
