// Hero illustration: two friends meeting at the end of a planned route.
// The dotted route and the pin echo the PlanTogether logo. Decorative only.
export default function HeroIllustration() {
	return (
		<div className="relative aspect-[5/4] w-full overflow-hidden rounded-[2rem] bg-[#DFF5E6]">
			<svg
				viewBox="0 0 520 420"
				preserveAspectRatio="xMidYMax slice"
				className="absolute inset-0 h-full w-full"
				aria-hidden="true"
				focusable="false"
			>
				{/* Sun */}
				<circle cx="400" cy="96" r="62" fill="#FFFFFF" opacity="0.35" />
				<circle cx="400" cy="96" r="38" fill="#FFFFFF" opacity="0.9" />

				{/* Cloud */}
				<g fill="#FFFFFF" opacity="0.9">
					<circle cx="104" cy="104" r="17" />
					<circle cx="128" cy="94" r="23" />
					<circle cx="153" cy="106" r="15" />
					<rect x="88" y="104" width="80" height="17" rx="8.5" />
				</g>

				{/* Mountains */}
				<path
					d="M-10 300 L120 150 L200 235 L300 118 L420 258 L530 196 L530 420 L-10 420 Z"
					fill="#B7E5CB"
					stroke="#B7E5CB"
					strokeWidth="6"
					strokeLinejoin="round"
				/>
				<path
					d="M120 150 L101 172 L112 168 L120 178 L129 168 L139 172 Z"
					fill="#FFFFFF"
				/>
				<path
					d="M300 118 L277 145 L290 140 L300 151 L311 140 L323 145 Z"
					fill="#FFFFFF"
				/>

				{/* Hills */}
				<path
					d="M-10 318 C80 268 170 278 250 298 C330 318 420 268 530 278 L530 420 L-10 420 Z"
					fill="#8FD4AE"
				/>
				<path
					d="M-10 362 C90 332 200 352 290 342 C380 332 450 302 530 312 L530 420 L-10 420 Z"
					fill="#4CAF7A"
				/>

				{/* Pine trees */}
				<g fill="#18584A">
					<path d="M150 262 L134 298 L166 298 Z" />
					<rect x="148" y="297" width="4" height="9" rx="1" />
					<path d="M178 276 L166 304 L190 304 Z" />
					<rect x="176" y="303" width="4" height="7" rx="1" />
					<path d="M478 250 L462 286 L494 286 Z" />
					<rect x="476" y="285" width="4" height="9" rx="1" />
				</g>

				{/* Planned route */}
				<path
					d="M64 396 C120 370 150 342 212 346 S300 356 352 318"
					fill="none"
					stroke="#FFFFFF"
					strokeWidth="4"
					strokeLinecap="round"
					strokeDasharray="0.5 12"
				/>
				<circle cx="64" cy="396" r="10" fill="#FFFFFF" />
				<circle cx="64" cy="396" r="4.5" fill="#18584A" />
				<circle cx="212" cy="346" r="7" fill="#FFFFFF" />

				{/* Destination pin */}
				<path
					d="M360 318s-25-21-25-40a25 25 0 0 1 50 0c0 19-25 40-25 40z"
					fill="#18584A"
				/>
				<circle cx="360" cy="278" r="9" fill="#FFFFFF" />

				{/* Two friends at the destination */}
				<g>
					<circle cx="404" cy="282" r="8" fill="#F1C7A3" />
					<path d="M392 322 v-16 a12 12 0 0 1 24 0 v16 z" fill="#18584A" />
					<circle cx="432" cy="285" r="8" fill="#C98E6B" />
					<path d="M420 322 v-13 a12 12 0 0 1 24 0 v13 z" fill="#A78BFA" />
				</g>
			</svg>
		</div>
	);
}
