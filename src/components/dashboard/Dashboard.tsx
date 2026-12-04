"use client";

import {useState} from "react";
import type {Plan} from "@/lib/mock-plans";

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
                    className={activeTab === "my" ? "border-b-2 border-[#18584A] font-semibold" : "text-gray-500"}
                >
                    My Plans
                    </button>
                    <button
                    onClick={() => setActiveTab("joined")}
                    className={activeTab === "joined" ? "border-b-2 border-[#18584A] font-semibold" : "text-gray-500"}
                >
                    Joined Plans
                </button>
                <button
                    onClick={() => setActiveTab("join")}
                    className={activeTab === "join" ? "border-b-2 border-[#18584A] font-semibold" : "text-gray-500"}
                >
                    Plans to Join
                </button>
            </div>

            {visiblePlans.map((plan) => (
                <p key={plan.id} className="mt-2">
                    {plan.title}
                </p> 
            ))}
        </div>
    );
}