import React, { useState } from "react";
import {
  FormControl,
  FormField,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Control, Path } from "react-hook-form";
import Image from "next/image";

interface CustomInputProps<T extends object> {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder: string;
  type?: string;
  showStrengthChecker?: boolean;
  isLoginForm?: boolean;
  onFocus?: () => void;
  onBlur?: () => void;
}

const CustomInput = <T extends object>({
  control,
  name,
  label,
  placeholder,
  type = "text",
  isLoginForm = false,
}: CustomInputProps<T>) => {
  const [, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  return (
    <FormField
      control={control}
      name={name}
      render={({ field, fieldState: { error } }) => (
        <div className="form-item space-y-2">
          <FormLabel className="text-text-secondary text-xs font-mono uppercase tracking-wider">
            {label}
          </FormLabel>
          <div className="flex flex-col w-full">
            <div className="relative w-full">
              <FormControl>
                <input
                  {...field}
                  value={String(field.value)}
                  onFocus={() => setIsFocused(true)}
                  onBlur={() => setIsFocused(false)}
                  type={
                    type === "password"
                      ? showPassword
                        ? "text"
                        : "password"
                      : type
                  }
                  className={`w-full 
                    h-[48px] 
                    px-4
                    py-2
                    rounded-lg
                    bg-surface
                    border
                    ${
                      !isLoginForm &&
                      (name === "Newpassword" ||
                        name === "confirmPassword" ||
                        name === "password" ||
                        name === "username") &&
                      error
                        ? "border-coral"
                        : "border-border-void"
                    }
                    focus:outline-none
                    focus:border-neon/50
                    focus:ring-1
                    focus:ring-neon/20
                    focus:bg-surface-raised
                    transition-all
                    duration-300
                    text-sm
                    text-text-primary
                    font-body
                    placeholder:text-text-muted
                    ${type === "password" ? "pr-12" : "pr-4"}`}
                  placeholder={placeholder}
                />
              </FormControl>
              {type === "password" && (
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-1.5 hover:bg-surface-hover rounded-lg transition-colors"
                >
                  <Image
                    src={showPassword ? "/eyeclosed.svg" : "/eye.svg"}
                    alt={showPassword ? "Hide password" : "Show password"}
                    width={20}
                    height={20}
                    className="w-4 h-4 sm:w-5 sm:h-5 opacity-50"
                  />
                </button>
              )}
            </div>
            {!isLoginForm && name === "password" && error && (
              <FormMessage className="text-coral text-xs mt-1.5 ml-1 font-body" />
            )}
            {(name === "Newpassword" || name === "confirmPassword") &&
              error && (
                <FormMessage className="text-coral text-xs mt-1.5 ml-1 font-body" />
              )}
            {name === "username" && error && (
              <FormMessage className="text-coral text-xs mt-1.5 ml-1 font-body" />
            )}
          </div>
        </div>
      )}
    />
  );
};

export default CustomInput;
