let marth = Number(prompt("hãy nhập vào điểm môn Toán của bạn: "));
let physic = Number(prompt("hãy nhập vào điểm môn Vật Lý của bạn: "));
let chemistry = Number(prompt("hãy nhập vào điểm môn Hóa học của bạn: "));
let avg = (marth + physic + chemistry)/ 3;
let rounded = Math.ceil(avg);
console.log(rounded);
document.write("Điểm trung bình ba môn học trên là"+rounded);
alert("Điểm trung bình ba môn học trên là"+rounded);