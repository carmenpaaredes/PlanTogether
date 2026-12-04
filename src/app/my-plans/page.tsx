import Logo from "@/components/ui/Logo";
import Dashboard from "@/components/dashboard/Dashboard";
import {plans, CURRENT_USER_ID} from "@/lib/mock-plans";

export default function MyPlansPage(){
    return (
    <main className="min-h-screen bg-[#F6FBF8] p-8">
      <Logo />
      <h1 className="mt-8 text-3xl font-bold text-[#173C35]">My Dashboard</h1>
      <Dashboard plans={plans} currentUserId={CURRENT_USER_ID} />
    </main>
  );
}