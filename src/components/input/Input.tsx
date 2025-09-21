"use client";

interface IInput {
  type: string;
  className?: string;
  placeholder?: string;
}

export default function Input(props: IInput) {
  const { type, className, placeholder, ...rest } = props;

  return (
    <div className="flex gap-4 w-full">
      <input
        type={type}
        placeholder={placeholder}
        className={`w-full h-12 bg-slate-900 text-white px-6 rounded-md
          border border-green-500 focus:border-green-500 focus:ring-2
          focus:ring-green-300 outline-none transition-all
          placeholder:text-slate-500 font-mono text-sm" ${className}`}
        {...rest}
      />
    </div>
  );
}
