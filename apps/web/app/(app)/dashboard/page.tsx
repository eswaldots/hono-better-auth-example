import { NavUser } from "@/components/auth/nav-user";
import { cn } from "@/lib/utils";

export default function Page() {
  return (
    <section className="flex flex-col gap-6 items-center">
      <h1
        className={cn(
          "text-primary leading-tighter max-w-2xl text-4xl font-semibold tracking-tight text-balance lg:leading-[1.1] lg:font-semibold xl:text-5xl xl:tracking-tighter"
        )}
      >
        Dashboard page
      </h1>
      <NavUser />
    </section>
  )
}
