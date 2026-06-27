import "./style.css";

const app = document.querySelector<HTMLDivElement>("#app");

if (!app) {
	throw new Error("Missing #app root element");
}

app.textContent = "[ i saw an owl ]";
