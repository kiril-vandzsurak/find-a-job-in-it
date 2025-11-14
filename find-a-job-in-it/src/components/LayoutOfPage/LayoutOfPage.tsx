import type { PropsWithChildren } from "react";

export default function LayoutOfPage({ children }: PropsWithChildren) {
  return (
    <div>
      <h1>It is a layout page!</h1>
      {children}
    </div>
  );
}
