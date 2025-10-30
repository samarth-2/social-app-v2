"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signupSchema } from "@/lib/validation/signupSchema";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { signupUser } from "@/redux/slices/authSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";

interface SignupForm {
  name: string;
  username: string;
  email: string;
  password: string;
}

export default function SignupPage() {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SignupForm>({
    resolver: yupResolver(signupSchema),
  });

  const onSubmit = (data: SignupForm) => {
    dispatch(signupUser(data));
    reset();
    router.push("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 shadow rounded">
      <h2 className="text-2xl font-semibold mb-6 text-center">Sign Up</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        
        <div>
          <input
            type="text"
            placeholder="Full Name"
            {...register("name")}
            className="w-full border rounded p-2"
          />
          <p className="text-red-500 text-sm">{errors.name?.message}</p>
        </div>

       
        <div>
          <input
            type="text"
            placeholder="Username"
            {...register("username")}
            className="w-full border rounded p-2"
          />
          <p className="text-red-500 text-sm">{errors.username?.message}</p>
        </div>

       
        <div>
          <input
            type="email"
            placeholder="Email"
            {...register("email")}
            className="w-full border rounded p-2"
          />
          <p className="text-red-500 text-sm">{errors.email?.message}</p>
        </div>

       
        <div>
          <input
            type="password"
            placeholder="Password"
            {...register("password")}
            className="w-full border rounded p-2"
          />
          <p className="text-red-500 text-sm">{errors.password?.message}</p>
        </div>

        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
        >
          {loading ? "Signing up..." : "Sign Up"}
        </button>

        {error && <p className="text-center text-red-600 mt-2">{error}</p>}
      </form>

      <p className="text-center text-gray-600 mt-4 text-sm">
        Already have an account?{" "}
        <Link href="/signin" className="text-blue-600 hover:underline">
          Sign In
        </Link>
      </p>
    </div>
  );
}
