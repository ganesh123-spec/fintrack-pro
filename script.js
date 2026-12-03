const get = (id) => document.getElementById(id);

let data = JSON.parse(localStorage.getItem("data")) || [];
let filter = "all";

get("userName").value = localStorage.getItem("name") || "";
get("currency").value = localStorage.getItem("currency") || "INR";
if (localStorage.getItem("dark") === "yes") document.body.classList.add("dark");

function money(n) {
  return n.toLocaleString("en-IN", { style: "currency", currency: get("currency").value });
}

function greet() {
  const name = get("userName").value.trim();
  get("greet").textContent = name ? "Welcome, " + name + " 👋" : "Welcome 👋";
}

function show() {
  let income = 0;
  let expense = 0;
  get("list").innerHTML = "";

  data.forEach((item, index) => {
    if (item.type === "income") income += item.amount;
    else expense += item.amount;

    if (filter !== "all" && filter !== item.type) return;

    const li = document.createElement("li");
    li.className = item.type;

    const title = document.createElement("span");
    title.textContent = item.title;

    const amount = document.createElement("strong");
    amount.textContent = (item.type === "income" ? "+" : "-") + money(item.amount);

    const btn = document.createElement("button");
    btn.textContent = "🗑️";
    btn.onclick = () => {
      data.splice(index, 1);
      save();
    };

    li.append(title, amount, btn);
    get("list").appendChild(li);
  });

  if (!get("list").children.length) get("list").innerHTML = "<li>No transactions yet</li>";

  get("income").textContent = money(income);
  get("expense").textContent = money(expense);
  get("balance").textContent = money(income - expense);

  const max = Math.max(income, expense, 1);
  get("incomeBar").style.width = (income / max) * 100 + "%";
  get("expenseBar").style.width = (expense / max) * 100 + "%";

  document.querySelectorAll("[data-filter]").forEach((b) => {
    b.classList.toggle("active", b.dataset.filter === filter);
  });
}

function save() {
  localStorage.setItem("data", JSON.stringify(data));
  show();
}

get("form").onsubmit = (e) => {
  e.preventDefault();
  const title = get("title").value.trim();
  const amount = Number(get("amount").value);
  if (!title || amount <= 0) return;
  data.push({ title, amount, type: get("type").value });
  get("form").reset();
  save();
};

document.querySelectorAll("[data-filter]").forEach((b) => {
  b.onclick = () => {
    filter = b.dataset.filter;
    show();
  };
});

get("userName").oninput = () => {
  localStorage.setItem("name", get("userName").value);
  greet();
};

get("currency").onchange = () => {
  localStorage.setItem("currency", get("currency").value);
  show();
};

get("themeBtn").onclick = () => {
  const dark = document.body.classList.toggle("dark");
  localStorage.setItem("dark", dark ? "yes" : "no");
};

get("resetBtn").onclick = () => {
  if (confirm("Delete all data?")) {
    localStorage.clear();
    location.reload();
  }
};

greet();
show();
