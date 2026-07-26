import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export default function Container({ children }: Props) {
  return (
    <div className="mx-auto w-full max-w-[1200px] px-6 md:px-10 xl:px-0">
      {children}
    </div>
  );
}