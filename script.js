const container = document.getElementById("array-container");
const algoSelect = document.getElementById("algo-select");
const sizeSlider = document.getElementById("size-slider");
const speedSlider = document.getElementById("speed-slider");
const generateBtn = document.getElementById("generate-btn");
const sortBtn = document.getElementById("sort-btn");

const algoTitle = document.getElementById("algo-title");
const algoDesc = document.getElementById("algo-desc");
const algoTime = document.getElementById("algo-time");
const algoSpace = document.getElementById("algo-space");

let array = [];

const algoInfo = {
  bubble: {
    title: "Bubble Sort",
    desc: "Repeatedly compares adjacent elements and swaps them if they are in the wrong order.",
    time: "O(n²)",
    space: "O(1)"
  },
  merge: {
    title: "Merge Sort",
    desc: "Divide-and-conquer algorithm that splits the array in half, sorts each half, and merges them back.",
    time: "O(n log n)",
    space: "O(n)"
  },
  quick: {
    title: "Quick Sort",
    desc: "Picks a pivot element and partitions smaller elements to the left and larger ones to the right.",
    time: "O(n log n) avg / O(n²) worst",
    space: "O(log n)"
  }
};

// Pause helper
function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function getDelay() {
  // Higher slider value = smaller delay = faster animation
  return 105 - Number(speedSlider.value);
}

function toggleControls(disabled) {
  algoSelect.disabled = disabled;
  sizeSlider.disabled = disabled;
  generateBtn.disabled = disabled;
  sortBtn.disabled = disabled;
}

// Create a new random array and draw bars
function generateArray() {
  const size = Number(sizeSlider.value);
  array = [];
  container.innerHTML = "";

  for (let i = 0; i < size; i++) {
    const val = Math.floor(Math.random() * 90) + 10; // 10% to 100%
    array.push(val);

    const bar = document.createElement("div");
    bar.classList.add("bar");
    bar.style.height = `${val}%`;
    container.appendChild(bar);
  }
}

// --- 1. BUBBLE SORT ---
async function bubbleSort() {
  const bars = document.getElementsByClassName("bar");
  for (let i = 0; i < array.length - 1; i++) {
    for (let j = 0; j < array.length - i - 1; j++) {
      bars[j].classList.add("comparing");
      bars[j + 1].classList.add("comparing");
      await sleep(getDelay());

      if (array[j] > array[j + 1]) {
        bars[j].classList.add("swapping");
        bars[j + 1].classList.add("swapping");

        [array[j], array[j + 1]] = [array[j + 1], array[j]];
        bars[j].style.height = `${array[j]}%`;
        bars[j + 1].style.height = `${array[j + 1]}%`;
        await sleep(getDelay());
      }

      bars[j].classList.remove("comparing", "swapping");
      bars[j + 1].classList.remove("comparing", "swapping");
    }
    bars[array.length - i - 1].classList.add("sorted");
  }
  bars[0].classList.add("sorted");
}

// --- 2. MERGE SORT ---
async function mergeSort(l = 0, r = array.length - 1) {
  if (l >= r) return;
  const mid = Math.floor((l + r) / 2);
  await mergeSort(l, mid);
  await mergeSort(mid + 1, r);
  await merge(l, mid, r);
}

async function merge(l, mid, r) {
  const bars = document.getElementsByClassName("bar");
  const left = array.slice(l, mid + 1);
  const right = array.slice(mid + 1, r + 1);
  let i = 0, j = 0, k = l;

  while (i < left.length && j < right.length) {
    bars[k].classList.add("comparing");
    await sleep(getDelay());

    if (left[i] <= right[j]) {
      array[k] = left[i++];
    } else {
      array[k] = right[j++];
    }
    bars[k].style.height = `${array[k]}%`;
    bars[k].classList.remove("comparing");
    k++;
  }

  while (i < left.length) {
    array[k] = left[i++];
    bars[k].style.height = `${array[k]}%`;
    await sleep(getDelay());
    k++;
  }

  while (j < right.length) {
    array[k] = right[j++];
    bars[k].style.height = `${array[k]}%`;
    await sleep(getDelay());
    k++;
  }
}

// --- 3. QUICK SORT ---
async function quickSort(low = 0, high = array.length - 1) {
  if (low < high) {
    const p = await partition(low, high);
    await quickSort(low, p - 1);
    await quickSort(p + 1, high);
  }
}

async function partition(low, high) {
  const bars = document.getElementsByClassName("bar");
  const pivot = array[high];
  let i = low - 1;

  for (let j = low; j < high; j++) {
    bars[j].classList.add("comparing");
    await sleep(getDelay());

    if (array[j] < pivot) {
      i++;
      [array[i], array[j]] = [array[j], array[i]];
      bars[i].style.height = `${array[i]}%`;
      bars[j].style.height = `${array[j]}%`;
      bars[i].classList.add("swapping");
      await sleep(getDelay());
      bars[i].classList.remove("swapping");
    }
    bars[j].classList.remove("comparing");
  }

  [array[i + 1], array[high]] = [array[high], array[i + 1]];
  bars[i + 1].style.height = `${array[i + 1]}%`;
  bars[high].style.height = `${array[high]}%`;
  return i + 1;
}

function markAllSorted() {
  const bars = document.getElementsByClassName("bar");
  for (let bar of bars) bar.classList.add("sorted");
}

// Event Listeners
sizeSlider.addEventListener("input", generateArray);
generateBtn.addEventListener("click", generateArray);

algoSelect.addEventListener("change", () => {
  const info = algoInfo[algoSelect.value];
  algoTitle.textContent = info.title;
  algoDesc.textContent = info.desc;
  algoTime.textContent = info.time;
  algoSpace.textContent = info.space;
});

sortBtn.addEventListener("click", async () => {
  toggleControls(true);
  const choice = algoSelect.value;

  if (choice === "bubble") await bubbleSort();
  if (choice === "merge") { await mergeSort(); markAllSorted(); }
  if (choice === "quick") { await quickSort(); markAllSorted(); }

  toggleControls(false);
});

// Initialize on page load
generateArray();