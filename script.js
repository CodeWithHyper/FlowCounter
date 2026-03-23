let count       = 0
let maxCapacity = null

const countEl      = document.getElementById("count-el")
const saveEl       = document.getElementById("save-el")
const historyEl    = document.getElementById("history-el")
const labelEl      = document.getElementById("occupancy-label")

function increment() {
  count += 1
  updateCount()
}

// Add decrement function
function decrement() {
  count = Math.max(0, count - 1)
  updateCount()
}

function updateCount() {
  countEl.textContent = count

  if (maxCapacity !== null && count >= maxCapacity) {
    countEl.classList.add("count--at-capacity")
  } else {
    countEl.classList.remove("count--at-capacity")
  }
}

function save() {
  const now   = new Date()
  const time  = now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit" })
  const label = `Today, ${time}`

  const li = buildEntryItem(count, label)

  document.querySelectorAll(".entry-item--active").forEach(el => {
    el.classList.remove("entry-item--active")
  })

  saveEl.prepend(li.cloneNode(true))

  const empty = historyEl.querySelector(".entries-empty")
  if (empty) empty.remove()
  historyEl.prepend(li)

  count = 0
  updateCount()
}

function buildEntryItem(value, time) {
  const li = document.createElement("li")
  li.className = "entry-item entry-item--active"
  li.innerHTML = `
    <div>
      <div class="entry-item__name">Saved Entry</div>
      <div class="entry-item__time">${time}</div>
    </div>
    <div class="entry-item__count">${value}</div>
  `
  return li
}

function showView(view) {
  document.getElementById("view-counter").hidden = view !== "counter"
  document.getElementById("view-history").hidden = view !== "history"

  document.querySelectorAll(".top-app-bar__nav-link").forEach(link => {
    link.classList.remove("top-app-bar__nav-link--active")
  })
  const activeLink = view === "counter"
    ? document.querySelectorAll(".top-app-bar__nav-link")[0]
    : document.querySelectorAll(".top-app-bar__nav-link")[1]
  activeLink.classList.add("top-app-bar__nav-link--active")

  document.getElementById("nav-counter").classList.toggle("bottom-nav__item--active",   view === "counter")
  document.getElementById("nav-counter").classList.toggle("bottom-nav__item--inactive", view !== "counter")
  document.getElementById("nav-history").classList.toggle("bottom-nav__item--active",   view === "history")
  document.getElementById("nav-history").classList.toggle("bottom-nav__item--inactive", view !== "history")

  return false 
}

function openSettings() {
  document.getElementById("settings-overlay").hidden = false
}

function closeSettings() {
  document.getElementById("settings-overlay").hidden = true
}

document.getElementById("settings-overlay").addEventListener("click", function(e) {
  if (e.target === this) closeSettings()
})

function setMaxCapacity(value) {
  maxCapacity = value === "" ? null : parseInt(value, 10)
  updateCount()
}

function toggleTheme() {
  const isLight = document.body.classList.toggle("light-mode")
  const btn = document.getElementById("theme-toggle")
  btn.setAttribute("aria-checked", isLight)
}

function clearHistory() {
  saveEl.innerHTML    = ""
  historyEl.innerHTML = '<li class="entries-empty">No saved entries yet.</li>'
  closeSettings()
}