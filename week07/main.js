// 1. find all drinks under <ul id="drink">
const allDrinks = document.querySelectorAll('#drink li');
console.log("✅ All drinks:", allDrinks);

// 2. get <li>Tea</li>
const tea = allDrinks[1];

// 2.1 previous element sibling
console.log("👈 Before Tea:", tea.previousElementSibling.innerText);

// 2.2 next element sibling
console.log("👉 After Tea:", tea.nextElementSibling.innerText);

// 2.3 parent element
console.log("👆 Parent of Tea:", tea.parentElement.id);

// 3. เปลี่ยนสี background ของ <li>Tea</li>
tea.style.backgroundColor = 'lightgreen';

// 4. เพิ่มเครื่องหมาย "⭐" ทุก li
allDrinks.forEach(item => {
  item.innerText = "⭐ " + item.innerText;
});
