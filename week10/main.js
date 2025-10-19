document.addEventListener('DOMContentLoaded', function() {
    const bgColor = localStorage.getItem('bgColor')
    const fontColor = localStorage.getItem('fontColor')
    const fontSize = localStorage.getItem('fontSize')
 
    if (bgColor) {
        document.getElementById(`bgColor`).value = bgColor;
        document.body.style.backgroundColor = bgColor;
    }
 
    if (fontColor) {
        document.getElementById(`fontColor`).value = fontColor;
        document.body.style.color = fontColor;
    }
 
    if (fontSize) {
        document.getElementById(`fontSize`).value = fontSize;
        updateFontSize(fontSize);
    }
});
 
function updateFontSize(size) {
    if (size === 'small') document.body.style.fontSize = '14px';
    else if (size === 'medium') document.body.style.fontSize = '18px';
    else if (size === 'large') document.body.style.fontSize = '24px';
}
 
document.getElementById('saveBtn').addEventListener('click', () => {
    const bgColor = document.getElementById('bgColor').value;
    const fontColor = document.getElementById('fontColor').value;
    const fontSize = document.getElementById('fontSize').value;
 
    localStorage.setItem('bgColor', bgColor);
    localStorage.setItem('fontColor', fontColor);
    localStorage.setItem('fontSize', fontSize);
 
    document.body.style.backgroundColor = bgColor;
    document.body.style.color = fontColor;
    updateFontSize(fontSize);
 
    alert('บันทึกเรียบร้อย')
});
 
document.getElementById('resetBtn').addEventListener('click', () => {
  localStorage.removeItem('bgColor');
  localStorage.removeItem('fontColor');
  localStorage.removeItem('fontSize');
 
  document.getElementById('bgColor').value = '#ffffff';
  document.getElementById('fontColor').value = '#000000';
  document.getElementById('fontSize').value = 'medium';
 
  document.body.style.backgroundColor = '#ffffff';
  document.body.style.color = '#000000';
  updateFontSize('medium');
 
  alert('รีเซ็ตเรียบร้อย');
});
 