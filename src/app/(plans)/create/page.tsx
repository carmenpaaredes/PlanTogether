import Logo from "@/components/ui/Logo";

import { createPlan } from "./actions";

const inputClass =
	"w-full rounded-xl border border-gray-200 bg-white px-4 py-3 outline-none focus:border-secondary";

export default function CreatePage() {
	return (
		<main className="min-h-screen bg-background p-8">
			<Logo />
			<h1 className="mt-8 text-3xl font-bold text-text">Create Plan</h1>

			<form action={createPlan} className="mt-6 space-y-4">
				<div>
					<label htmlFor="title" className="mb-1 block text-sm font-semibold">Title</label>
					<input id="title" name="title" required className={inputClass} />
				</div>

				<div>
					<label htmlFor="description" className="mb-1 block text-sm font-semibold">Description</label>
					<textarea id="description" name="description" required className={inputClass} />
				</div>

				<div>
					<label htmlFor="location" className="mb-1 block text-sm font-semibold">Location</label>
					<input id="location" name="location" required className={inputClass} />
				</div>

				<div className="flex gap-4">
					<div className="flex-1">
						<label htmlFor="startsAt" className="mb-1 block text-sm font-semibold">Starts</label>
						<input id="startsAt" name="startsAt" type="datetime-local" required className={inputClass} />
					</div>
					<div className="flex-1">
						<label htmlFor="endsAt" className="mb-1 block text-sm font-semibold">Ends</label>
						<input id="endsAt" name="endsAt" type="datetime-local" required className={inputClass} />
					</div>
				</div>

				<div>
					<label htmlFor="visibility" className="mb-1 block text-sm font-semibold">Visibility</label>
					<select id="visibility" name="visibility" className={inputClass}>
						<option value="public">Public</option>
						<option value="private">Private</option>
					</select>
				</div>

				<button
					type="submit"
					className="w-full rounded-xl bg-primary py-3 font-semibold text-white hover:bg-secondary"
				>
					Create Plan
				</button>
			</form>
		</main>
	);
}