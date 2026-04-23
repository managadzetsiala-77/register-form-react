import React, { useState } from "react";
import { useForm } from "react-hook-form";

export default function RegisterForm() {
  const [hide, setHide] = useState(true);
  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm();
const image = watch("image")

  function submit(data) {
    console.log(data);
    reset();
  }
  function hideAndShow() {
    setHide((prev) => !prev);
    console.log(hide);
    l
  }

  return (
    <>
      <div className="p-5 bg-amber-100 flex flex-col w-fit m-5">
        <h2 className="text-gray-400 font-semibold text-2xl mb-4">
          Register form
        </h2>
        <form
          className="flex flex-col gap-4"
          onSubmit={handleSubmit(submit)}
          autoComplete="off"
        >
          <div>
            <input
              className={`border outline-0 ${
                errors.email && "border-red-400 "
              } px-3 py-1.5`}
              type="text"
              placeholder="Enter Email"
              {...register("email", {
                required: "email is required",
                minLength: { value: 3, message: "min length is 3" },
                pattern: {
                  value: /^[^@\s]+@[^@\s]+\.[^@\s]+$/,
                  message: "invalid format",
                },
              })}
            />

            {errors.email && (
              <p className="text-red-400">{errors.email.message}</p>
            )}
          </div>
          <div className="relative">
            <input
              className={`border outline-0  ${
                errors.password && "border-red-400"
              } px-3 py-1.5`}
              type={`${hide ? "password" : "text"}`}
              placeholder="Enter a Password"
              {...register("password", {
                required: "password is required",
                validate: {
                  minLength: (v) =>
                    v.length >= 8 || "Password must be at list 8 character",
                  uppercaes: (v) =>
                    /[A-Z]/.test(v) ||
                    "Include at list one uppercase character",
                  specialCharacter: (v) =>
                    /^(?=.*[!@#$%^&*(),.?":{}|<>])/.test(v) ||
                    "Must include on of special character",
                },
              })}
            />

            {errors.password && (
              <p className="text-red-400">{errors.password.message}</p>
            )}
            <span
              className="absolute right-2 top-2 cursor-pointer"
              onClick={hideAndShow}
            >
              {" "}
              {hide ? "👁️" : "😍"}
            </span>
          </div>
          <div>
            <label htmlFor="image">🙈Uploade image</label>
            <input type="file" id="image" hidden {...register("image", {required: true})} />
            <div className="w-18 h-18 bg-gray-400 rounded-[50%] overflow-hidden">
            {image?.[0] && <img className="w-full h-full" src={URL.createObjectURL(image[0])} alt="" />}
            </div>
          </div>
          <div>
            <button
              className="bg-green-400 px-4 py-2 text-white text-xl"
              type="submit"
            >
              Submit
            </button>
          </div>
        </form>
      </div>
    </>
  );
}
