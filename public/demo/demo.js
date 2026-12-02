const items = [...document.querySelectorAll('[data-exercise]')]
const workout = document.getElementById('workout')
const water = document.getElementById('water')
const undo = document.getElementById('undo')
const storeKey = 'forgefit-guest-demo-v1'

let done = new Set()
let glasses = 0
try {
  const stored = JSON.parse(localStorage.getItem(storeKey))
  if (Array.isArray(stored?.done)) {
    done = new Set(items.map(item => item.dataset.exercise).filter(name => stored.done.includes(name)))
  }
  if (Number.isSafeInteger(stored?.glasses) && stored.glasses > 0) glasses = stored.glasses
} catch {
  // Some browsers restrict storage for local files. The demo still works in this tab.
}

function render() {
  for (const item of items) item.checked = done.has(item.dataset.exercise)
  workout.textContent = done.size === items.length ? 'Sample session complete.' :
    `${done.size} of ${items.length} activities complete.`
  water.textContent = `${glasses} ${glasses === 1 ? 'glass' : 'glasses'} logged.`
  undo.disabled = glasses === 0
}

function save() {
  try { localStorage.setItem(storeKey, JSON.stringify({ done: [...done], glasses })) } catch {}
  render()
}

for (const item of items) {
  item.addEventListener('change', () => {
    const name = item.dataset.exercise
    if (item.checked) done.add(name)
    else done.delete(name)
    save()
  })
}
document.getElementById('add').addEventListener('click', () => { glasses += 1; save() })
undo.addEventListener('click', () => { glasses = Math.max(0, glasses - 1); save() })
document.getElementById('reset').addEventListener('click', () => { done.clear(); glasses = 0; save() })
render()
