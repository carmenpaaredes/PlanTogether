
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { Plan } from "@/lib/mock-plans";
import PlanCard from "./PlanCard";
import { joinPlan } from "@/app/(plans)/manage/actions";

interface DashboardProps {
    plans: Plan[];
    currentUserId: string;
}

export default function Dashboard({ plans, currentUserId }: DashboardProps) {
    const [activeTab, setActiveTab] = useState("my");
    const [isJoining, setIsJoining] = useState<string | null>(null);
    const router = useRouter();

    // Plans created by the current user
    const myPlans = plans.filter(
        (plan) => plan.ownerId === currentUserId
    );

    // Plans joined by the current user
    const joinedPlans = plans.filter(
        (plan) =>
            plan.ownerId !== currentUserId &&
            plan.participantIds.includes(currentUserId)
    );

    // Plans the user can still join
    const plansToJoin = plans.filter(
        (plan) =>
            plan.ownerId !== currentUserId &&
            !plan.participantIds.includes(currentUserId)
    );

    let visiblePlans = myPlans;

    if (activeTab === "joined") {
        visiblePlans = joinedPlans;
    }

    if (activeTab === "join") {
        visiblePlans = plansToJoin;
    }

    // Join a plan and save the participation in the database
    async function handleJoinPlan(planId: string) {
        try {
            setIsJoining(planId);

            await joinPlan(planId);

            router.refresh();
        } catch (error) {
            console.error("Error joining plan:", error);
            alert("Could not join this plan. Please try again.");
        } finally {
            setIsJoining(null);
        }
    }

    return (
        <div className="mt-6">
            <div className="flex gap-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab("my")}
                    className={
                        "flex-1 pb-2 text-center " +
                        (activeTab === "my"
                            ? "border-b-2 border-[#18584A] font-semibold"
                            : "text-gray-500")
                    }
                >
                    My Plans ({myPlans.length})
                </button>

                <button
                    onClick={() => setActiveTab("joined")}
                    className={
                        "flex-1 pb-2 text-center " +
                        (activeTab === "joined"
                            ? "border-b-2 border-[#18584A] font-semibold"
                            : "text-gray-500")
                    }
                >
                    Joined Plans ({joinedPlans.length})
                </button>

                <button
                    onClick={() => setActiveTab("join")}
                    className={
                        "flex-1 pb-2 text-center " +
                        (activeTab === "join"
                            ? "border-b-2 border-[#18584A] font-semibold"
                            : "text-gray-500")
                    }
                >
                    Plans to Join ({plansToJoin.length})
                </button>
            </div>

            {visiblePlans.length === 0 && (
                <p className="mt-6 text-center text-gray-500">
                    No plans found.
                </p>
            )}

            {visiblePlans.map((plan) => (
                <div
                    key={plan.id}
                    className="mt-2 flex items-center justify-between"
                >
                    <div className="flex-1">
                        <PlanCard plan={plan} />
                    </div>

                    {activeTab === "join" && (
                        <button
                            onClick={() => handleJoinPlan(plan.id)}
                            disabled={isJoining === plan.id}
                            className="rounded-xl bg-[#18584A] px-4 py-1 text-sm text-white hover:bg-[#4CAF7A] disabled:opacity-50"
                        >
                            {isJoining === plan.id ? "Joining..." : "Join"}
                        </button>
                    )}
                </div>
            ))}
        </div>
    );
}
