import Button from "@/app/components/Button";
import FormField from "@/app/components/FormField";
import Link from "next/link";
import React from "react";

const LoginPage = () => {
  return (
    <div className="flex justify-center items-center h-screen bg-[#0864AF]">
      <div className="bg-black p-10 text-white flex flex-col min-w-[550px]  shadow-2xl shadow-white/60 rounded-xl ">
        <div className="flex flex-col">
          <img src="udsm-logo.png" alt="" className="size-32 mx-auto" />
          <h3 className="text-center mt-4 text-2xl font-bold capitalize text-[#0864AF]">
            Welcome back
          </h3>
        </div>
        <div className="">
          <FormField
            label="Registration Number"
            placeholder="Enter your registration no"
          />
          <FormField label="Password" placeholder="Enter your password" />
        </div>
        <div>
          <Button placeholder="Login" />
        </div>
        <div className="border border-slate-400 mt-4"></div>
        <div className="flex flex-row justify-between mt-4 text-slate-400">
          <p>
            Don't have an account?{" "}
            <Link
              href="/register"
              className="text-blue-400 hover:underline"
            >
              Sign up
            </Link>
          </p>
          <Link href="/forgot-password" className="hover:underline">
            forgot password?{" "}
          </Link>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
