'use client'
import Button from "@/components/Button";
import FormField from "@/components/FormField";
import Link from "next/link";
import React from "react";
import { useForm } from "react-hook-form";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { signIn } from "next-auth/react";
import Image from "next/image";

type LoginFormData = {
  regNo: string;
  password: string;
};

const LoginForm = () => {
  const { register, handleSubmit, formState: { errors } } = useForm<LoginFormData>();
  const router = useRouter();

  const onSubmit = async (data: LoginFormData) => {
    try {
      const result = await signIn("credentials", {
        regNo: data.regNo,
        password: data.password,
        redirect: false,
      });
      if (result?.error) {
        toast.error(result.error || "Login failed");
      } else {
        toast.success("Login successful!");
        setTimeout(() => {
          if (data.regNo === "admin" && data.password === "admin123") {
            window.location.href = "/adminPanel";
          } else {
            router.push("/");
          }
        }, 500);
      }
    } catch (error) {
      toast.error("An unexpected error occurred during login.");
      console.error("Login error:", error);
    }
  };

  return (
    <div className="bg-black p-10 text-white flex flex-col min-w-[550px] shadow-2xl shadow-white/60 rounded-xl">
      <div className="flex flex-col">
        <Image src="/udsm-logo.png" width={128} height={128} alt="" className="size-32 mx-auto" />
        <h3 className="text-center mt-4 text-2xl font-bold capitalize text-[#0864AF]">
          Welcome back
        </h3>
      </div>
      <form onSubmit={handleSubmit(onSubmit)}>
        <div className="">
          <FormField
            label="Registration Number"
            placeholder="Enter your registration no"
            {...register("regNo", { required: "Registration number is required" })}
            error={errors.regNo?.message}
          />
          <FormField
            label="Password"
            placeholder="Enter your password"
            type="password"
            {...register("password", { required: "Password is required" })}
            error={errors.password?.message}
          />
        </div>
        <div className="flex mt-6">
          <Button type="submit" className="flex-1">
            Login
          </Button>
        </div>
      </form>
      <div className="border border-slate-400 mt-4"></div>
      <div className="flex flex-row justify-between mt-4 text-slate-400">
        <p>
          Don&apos;t have an account?{" "}
          <Link href="/register" className="text-blue-400 hover:underline">
            Sign up
          </Link>
        </p>
        <Link href="/forgot-password" className="hover:underline">
          forgot password?{" "}
        </Link>
      </div>
    </div>
  );
};

export default LoginForm; 