"use client";

interface IButton {
  children: React.ReactNode;
  className: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
}

export default function Button(props: IButton) {
  const { children, type, onClick, className, ...rest } = props;
  return (
    <>
      <button
        type={type}
        className={className}
        onClick={onClick}
        {...rest}
      >
        {children}
      </button>
    </>
  );
}