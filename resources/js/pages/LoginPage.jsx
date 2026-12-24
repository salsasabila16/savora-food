import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, Lock, ArrowRight, CheckCircle2 } from 'lucide-react';
import SavoraLogo from '../components/SavoraLogo';

export default function MasukPage() {
    const [isRegisterMode, setIsRegisterMode] = useState(false);
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [submitted, setSubmitted] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
    };

    return (
        <section className="bg-[#FFF7EF]/60 py-14 lg:py-20">
            <div className="max-w-[1240px] mx-auto px-6">
                <div className="max-w-[440px] mx-auto bg-white rounded-[24px] border border-[#EEEEEE] p-8 sm:p-10 shadow-[0_12px_34px_rgba(32,32,32,0.05)]">
                    <div className="flex justify-center mb-6">
                        <SavoraLogo />
                    </div>

                    <div className="text-center mb-7">
                        <h1 className="text-[26px] font-extrabold text-[#202020] tracking-tight">
                            {isRegisterMode ? 'Buat Akun Anda' : 'Selamat Datang Kembali'}
                        </h1>
                        <p className="mt-1.5 text-[14px] text-[#777777]">
                            {isRegisterMode
                                ? 'Bergabung dengan SAVORA untuk menemukan restoran terbaik dan melacak pesanan Anda.'
                                : 'Masuk untuk melanjutkan memesan makanan favorit Anda.'}
                        </p>
                    </div>

                    {submitted ? (
                        <div className="rounded-2xl bg-[#FFF7EF] border border-[#F36B16]/20 p-6 text-center">
                            <CheckCircle2 className="w-8 h-8 text-[#F36B16] mx-auto mb-3" />
                            <h2 className="text-[17px] font-bold text-[#202020]">
                                {isRegisterMode ? 'Akun Dibuat' : 'Berhasil Masuk'}
                            </h2>
                            <p className="mt-1 text-[13px] text-[#777777]">
                                Selamat datang di SAVORA, {email || 'guest@savora.app'}.
                            </p>
                            <Link
                                to="/explore"
                                className="mt-5 inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#F36B16] text-white text-[14px] font-semibold"
                            >
                                <span>Mulai Menjelajah</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    ) : (
                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div>
                                <label
                                    htmlFor="login-email"
                                    className="block text-[13px] font-semibold text-[#202020] mb-1.5"
                                >
                                    Alamat Email
                                </label>
                                <div className="relative">
                                    <Mail className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    <input
                                        id="login-email"
                                        type="email"
                                        required
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="anda@contoh.com"
                                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#EEEEEE] text-[14px] text-[#202020] placeholder:text-[#777777] focus:outline-none focus:border-[#F36B16]"
                                    />
                                </div>
                            </div>

                            <div>
                                <label
                                    htmlFor="login-password"
                                    className="block text-[13px] font-semibold text-[#202020] mb-1.5"
                                >
                                    Kata Sandi
                                </label>
                                <div className="relative">
                                    <Lock className="w-4 h-4 text-[#777777] absolute left-3.5 top-1/2 -translate-y-1/2" />
                                    <input
                                        id="login-password"
                                        type="password"
                                        required
                                        value={password}
                                        onChange={(e) => setPassword(e.target.value)}
                                        placeholder="Masukkan kata sandi Anda"
                                        className="w-full h-11 pl-10 pr-4 rounded-xl border border-[#EEEEEE] text-[14px] text-[#202020] placeholder:text-[#777777] focus:outline-none focus:border-[#F36B16]"
                                    />
                                </div>
                            </div>

                            <button
                                type="submit"
                                className="w-full h-12 rounded-xl bg-[#F36B16] hover:bg-[#DF5D0C] text-white text-[15px] font-bold transition-colors cursor-pointer mt-2"
                            >
                                {isRegisterMode ? 'Buat Akun' : 'Masuk'}
                            </button>
                        </form>
                    )}

                    <div className="mt-6 pt-5 border-t border-[#EEEEEE] text-center text-[13px] text-[#777777]">
                        {isRegisterMode ? (
                            <>
                                Sudah punya akun?{' '}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsRegisterMode(false);
                                        setSubmitted(false);
                                    }}
                                    className="font-bold text-[#F36B16] hover:underline cursor-pointer"
                                >
                                    Masuk di sini
                                </button>
                            </>
                        ) : (
                            <>
                                Belum punya akun?{' '}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsRegisterMode(true);
                                        setSubmitted(false);
                                    }}
                                    className="font-bold text-[#F36B16] hover:underline cursor-pointer"
                                >
                                    Daftar sekarang
                                </button>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
