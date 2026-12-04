import Logo from "@/components/ui/Logo";
import {plans, CURRENT_USER_ID} from "@/lib/mock-plans";

export default function MyPlansPage(){
    //planes q he creado yo
    const myPlans = plans.filter(plan => plan.ownerId === CURRENT_USER_ID);

    //planes en los q participo
    const joinedPlans = plans.filter(
        (plan)=>
            plan.ownerId !== CURRENT_USER_ID && plan.participantIds.includes(CURRENT_USER_ID),
    );

    return (
    <main className="min-h-screen bg-[#F6FBF8] p-8">
      <Logo />

      <h1 className="mt-8 text-3xl font-bold text-[#173C35]">My Dashboard</h1>

      <h2 className="mt-6 font-semibold">My Plans {myPlans.length}</h2>
      {myPlans.map((plan) => (
        <p key={plan.id}>{plan.title}</p>
      ))}

      <h2 className="mt-6 font-semibold">Joined Plans {joinedPlans.length}</h2>
      {joinedPlans.map((plan) => (
        <p key={plan.id}>{plan.title}</p>
      ))}
    </main>
  );
}