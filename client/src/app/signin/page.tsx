"use client";

import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { signinSchema } from "@/lib/validation/signinSchema";
import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import { signinUser } from "@/redux/slices/authSlice";
import { useRouter } from "next/navigation";
interface SigninForm {
  email: string;
  password: string;
}

export default function SigninPage() {
  const dispatch = useAppDispatch();
  const router = useRouter();
  const { loading, error } = useAppSelector((state) => state.auth);

  const { register, handleSubmit,reset, formState: { errors } } = useForm<SigninForm>({
    resolver: yupResolver(signinSchema),
  });

  const onSubmit = (data: SigninForm) => {
    dispatch(signinUser(data));
    reset();
    router.push("/");
  };

  return (
    <div className="max-w-md mx-auto mt-10 bg-white p-8 shadow rounded">
      <h2 className="text-2xl font-semibold mb-6 text-center">Sign In</h2>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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
          {loading ? "Signing in..." : "Sign In"}
        </button>
        {error && <p className="text-center text-red-600 mt-2">{error}</p>}
      </form>
    </div>
  );
}
