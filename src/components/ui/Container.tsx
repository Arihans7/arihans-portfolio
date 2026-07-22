import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function Container({ children }: Props) {
  return (
    <div className="mx-auto w-full max-w-[1400px] px-8 lg:px-16">
      {children}
    </div>
  );
}