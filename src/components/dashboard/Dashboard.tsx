"use client";

import {useState} from "react";
import type {Plan} from "@/lib/mock-plans";
import PlanCard from "./PlanCard";

interface DashboardProps {
    plans: Plan[];
    currentUserId: string;
}

export default function Dashboard({plans, currentUserId}: DashboardProps) {
    //pestaña abierta
    const [activeTab, setActiveTab] = useState("my");
    const [allPlans, setAllPlans] = useState(plans);    

    const myPlans = allPlans.filter(plan => plan.ownerId === currentUserId);
    const joinedPlans = allPlans.filter(
        (plan) =>
            plan.ownerId !== currentUserId && plan.participantIds.includes(currentUserId),
    );
    const plansToJoin = allPlans.filter((plan) => !plan.participantIds.includes(currentUserId));

    let visiblePlans = myPlans;
    if (activeTab === "joined") {
        visiblePlans = joinedPlans;
    }
    if(activeTab === "join") {
        visiblePlans = plansToJoin;
    }

    //unirme a un plan
    function joinPlan(planId: string) {
        setAllPlans(
            allPlans.map((plan) =>
                plan.id === planId
                    ? {...plan, participantIds: [...plan.participantIds, currentUserId]}
                    : plan
            ),
        );
    }

    return (
        <div className="mt-6">
            <div className="flex gap-4 border-b border-gray-200">
                <button
                    onClick={() => setActiveTab("my")}
                    className={"flex-1 pb-2 text-center " + (activeTab === "my" ? "border-b-2 border-[#18584A] font-semibold" : "text-gray-500")}
                >
                    My Plans ({myPlans.length})
                </button>
                <button
                    onClick={() => setActiveTab("joined")}
                    className={"flex-1 pb-2 text-center " + (activeTab === "joined" ? "border-b-2 border-[#18584A] font-semibold" : "text-gray-500")}
                >
                    Joined Plans ({joinedPlans.length})
                </button>
                <button
                    onClick={() => setActiveTab("join")}
                    className={"flex-1 pb-2 text-center " + (activeTab === "join" ? "border-b-2 border-[#18584A] font-semibold" : "text-gray-500")}
                >
                    Plans to Join ({plansToJoin.length})
                </button>
            </div>

            {visiblePlans.map((plan) => (
                <div key={plan.id} className="mt-2 flex items-center justify-between">
                    <div className="flex-1">
                        <PlanCard plan={plan} />
                    </div>
                    {activeTab === "join" && (
                        <button
                            onClick={() => joinPlan(plan.id)}
                            className="rounded-xl bg-[#18584A] px-4 py-1 text-sm text-white hover:bg-[#4CAF7A]"
                            >
                                Join
                            </button>
                    )}
                </div>
            ))}
        </div>
    );
}