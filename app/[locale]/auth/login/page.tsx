'use client';

import { useTranslation } from "react-i18next";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import GoogleLoginButton from "@/components/ui/GoogleLoginButton";
import { ArrowLeft, ShieldCheck, Zap, Sparkles } from "lucide-react";
import Image from "next/image";
import { useAuth } from "@/components/providers/auth-provider";
import { useRouter } from "next/navigation";
import { useEffect } from "react";


export default function LoginPage() {
    const { t } = useTranslation();
    const { user, isLoading } = useAuth();
    const router = useRouter();

    useEffect(() => {
        if (!isLoading && user) {
            router.replace('/creator-studio'); // Redirect if already logged in
        }
    }, [user, isLoading, router]);

    return (
        <div className="min-h-screen grid lg:grid-cols-2">
            {/* Left Column - Branding & Testimonial (Hidden on Mobile) */}
            <div className="hidden lg:flex relative flex-col justify-between p-10 bg-muted text-foreground overflow-hidden">
                <div className="absolute inset-0 bg-background/50">
                    {/* Abstract Background Shapes */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-500/20 rounded-full blur-[100px] translate-x-1/2 -translate-y-1/2" />
                    <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-purple-500/20 rounded-full blur-[100px] -translate-x-1/2 translate-y-1/2" />
                    <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
                </div>

                <div className="relative z-10">
                    <Link href="/" className="flex items-center gap-2 mb-10 w-fit">
                        <Image
                            src="/images/snapify-logo.png"
                            alt="Snapify"
                            width={120}
                            height={40}
                            className="h-8 w-auto dark:brightness-0 dark:invert"
                            priority
                        />
                    </Link>
                </div>

                <div className="relative z-10 max-w-md space-y-8">
                    <div className="space-y-6">
                        <blockquote className="space-y-2">
                            <p className="text-2xl font-medium leading-relaxed">
                                &ldquo;{t('auth.testimonial')}&rdquo;
                            </p>
                            <footer className="text-sm opacity-80">
                                <div className="font-semibold">{t('auth.testimonial_author')}</div>
                                <div>{t('auth.testimonial_role')}</div>
                            </footer>
                        </blockquote>
                    </div>

                    <div className="flex gap-4 text-sm font-medium opacity-60">
                        <div className="flex items-center gap-2">
                            <Zap className="h-4 w-4" />
                            <span>{t('auth.lightning_fast')}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <Sparkles className="h-4 w-4" />
                            <span>{t('auth.ai_powered')}</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Right Column - Login Form */}
            <div className="relative flex flex-col justify-center items-center p-6 sm:p-10 lg:p-20 bg-background">
                <Button variant="ghost" asChild className="absolute top-4 left-4 md:top-8 md:left-8">
                    <Link href="/" className="flex items-center gap-2 text-muted-foreground hover:text-foreground">
                        <ArrowLeft className="h-4 w-4" />
                        {t('auth.back_home') || "Back"}
                    </Link>
                </Button>

                <div className="w-full max-w-sm space-y-8">
                    <div className="flex flex-col space-y-2 text-center">
                        <div className="mx-auto h-12 w-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 lg:hidden">
                            <ShieldCheck className="h-6 w-6 text-primary" />
                        </div>
                        <h1 className="text-3xl font-semibold tracking-tight">
                            {t('auth.welcome_back') || "Welcome back"}
                        </h1>
                        <p className="text-sm text-muted-foreground">
                            {t('auth.login_subtitle') || "Sign in to your account to continue"}
                        </p>
                    </div>

                    <div className="space-y-6">
                        <GoogleLoginButton className="w-full" />

                        <div className="relative">
                            <div className="absolute inset-0 flex items-center">
                                <span className="w-full border-t" />
                            </div>
                            <div className="relative flex justify-center text-xs uppercase">
                                <span className="bg-background px-2 text-muted-foreground">
                                    {t('auth.secure_access') || "Secure Access"}
                                </span>
                            </div>
                        </div>

                        <p className="px-8 text-center text-sm text-muted-foreground">
                            {t('auth.agree_policy')}{" "}
                            <Link
                                href="/terms"
                                className="underline underline-offset-4 hover:text-primary"
                            >
                                {t('footer.terms') || "Terms"}
                            </Link>{" "}
                            {t('auth.and')}{" "}
                            <Link
                                href="/privacy"
                                className="underline underline-offset-4 hover:text-primary"
                            >
                                {t('footer.privacy') || "Privacy Policy"}
                            </Link>
                            .
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
