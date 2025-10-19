// 1. สร้าง array ชื่อ quotes เก็บคำคมอย่างน้อย 3 อัน
// ตัวอย่าง
let quotes = [
  { text: "The best way to get started is to quit talking and begin doing.", author: "Walt Disney" },
  { text: "Life is what happens when you're busy making other plans.", author: "John Lennon" },
  { text: "In the middle of every difficulty lies opportunity.", author: "Albert Einstein" }
];

// 2. เขียนฟังก์ชัน addQuote(text, author) เพื่อเพิ่มคำคมใหม่เข้า array
function addQuote(text, author) {
  quotes.push({ text, author });
}

// 3. เขียนฟังก์ชัน getRandomQuote() เพื่อสุ่ม quote 1 อันจาก array
function getRandomQuote() {
  const randomIndex = Math.floor(Math.random() * quotes.length);
  return quotes[randomIndex];
}

// 4. เขียนฟังก์ชัน findQuoteByAuthor(author) เพื่อหาคำคมที่เขียนโดยคนๆนั้น
function findQuoteByAuthor(author) {
  return quotes.filter(q => q.author === author);
}

// 5. ทดสอบการทำงาน
addQuote("Do what you can, with what you have, where you are.", "Theodore Roosevelt");

console.log("🔹 Random Quote:", getRandomQuote());
console.log("🔹 Quote by Einstein:", findQuoteByAuthor("Albert Einstein"));