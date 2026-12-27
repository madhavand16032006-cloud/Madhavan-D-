import type { Config } from "tailwindcss";
export default { content: ["./app/**/*.tsx", "./components/**/*.tsx"], theme: { extend: { fontFamily: { serif: ["var(--serif)", "serif"], sans: ["var(--sans)", "sans-serif"] } } } } satisfies Config;
