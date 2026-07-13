import { Suspense } from "react";
import CreateForm from "./CreateForm";

export default function CreatePage() {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-app items-center justify-center bg-[#0a0a0a]">
          <span className="font-sans text-xs tracking-[0.3em] text-gold/50">LOADING…</span>
        </div>
      }
    >
      <CreateForm />
    </Suspense>
  );
}
