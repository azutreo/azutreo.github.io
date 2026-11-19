export type Link = {
	label: string;
	url: string;
};

export type Stat = {
	value: string;
	label: string;
};

export type Profile = {
	name: string;
	title: string;
	about: string[];
	stats: Stat[];
	links: Link[];
	resumeUrl: string;
};

export const profile: Profile = {
	name: "Azutreo",
	title: "Senior Game Developer",
	about: [
		"I design, build, and run games on Roblox, specializing in Luau gameplay systems, client/server replication, and live operations.",
		"Previously Programmer III at Gamefam and Senior Gameplay Engineer at Supersocial. Now building my own games independently.",
	],
	// Visits are the resume figures for Car Dealership Tycoon, Sonic Speed Simulator, and SpongeBob Simulator.
	stats: [
		{ value: "4B+", label: "visits on games I've worked on" },
		{ value: "2017", label: "making Roblox games since" },
	],
	links: [
		{ label: "Roblox", url: "https://roblox.com/users/9221415/profile" },
		{ label: "LinkedIn", url: "https://linkedin.com/in/nicholas-foreman" },
		{ label: "GitHub", url: "https://github.com/nicholasforeman" },
		{ label: "X", url: "https://x.com/azutreo" },
		{ label: "Instagram", url: "https://instagram.com/azutreo/" },
	],
	resumeUrl: "https://nicholasforeman.com",
};
