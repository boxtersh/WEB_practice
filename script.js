/* ************ задача 1  ************ */
const btnTask1 = document.getElementsByClassName('btn-dark')[0];
const pTask1 = document.getElementById('pTask1');

btnTask1.addEventListener('click', () => {
    pTask1.classList.toggle('text-color-blue');
});

/* ************ задача 2  ************ */
const btnTask2 = document.getElementsByClassName('btn-info')[0];
const inputTask2 = document.getElementById('inputTask2');
btnTask2.addEventListener('click', () => {
    inputTask2.value = '';
});

/* ************ задача 3  ************ */
const btnTask3 = document.getElementsByClassName('btn-success')[0];
const inputTask3 = document.getElementById('inputTask3');
const pTask3 = document.querySelector('.task3>p');
btnTask3.addEventListener('click', () => {
    pTask3.textContent = inputTask3.value;
    inputTask3.value = '';
});

/* ************ задача 4  ************ */
const btnTask4 = document.querySelector('.task4>button');
const divTask4 = document.querySelector('.task4>div');
btnTask4.addEventListener('click', () => {
    if (divTask4.classList.contains('color-blue'))
    divTask4.classList.remove('color-blue');
    else divTask4.classList.add('color-blue');
});

/* ************ задача 5  ************ */
const btnTask5 = document.querySelector('.task5>button');
const divTask5 = document.querySelector('.task5');
let ulTask5 = document.createElement('ul');
btnTask5.addEventListener('click', () => {
    for(let i=0; i<10; i++) {
    let liTask5 = document.createElement('li');
    liTask5.textContent = `Пункт ${i}`;
    if (i%2==0) liTask5.classList.add('liTask5-color');
    ulTask5.append(liTask5);
    }
    divTask5.append(ulTask5);
});

/* ************ задача 6  ************ */
const btnTask6 = document.querySelector('.task6>button');
const h6Task6 = document.querySelector('.task6>h6');
btnTask6.addEventListener('click', () => {
    h6Task6.classList.toggle('hide');
});

/* ************ задача 7  ************ */
const btn1Task7 = document.querySelector('.task7 .btn-dark');
const btn2Task7 = document.querySelector('.task7 .btn-info');
const h6Task7 = document.querySelector('.task7>h6');
btn1Task7.addEventListener('click', () => {
    if (h6Task7.classList.contains('font-size33')){
    h6Task7.classList.remove('font-size33')}
});
btn2Task7.addEventListener('click', () => {
    if (!h6Task7.classList.contains('font-size33')){
    h6Task7.classList.add('font-size33')}
});

/* ************ задача 8  ************ */
const imgTask8 = document.querySelector('.task8 img');
imgTask8.addEventListener('mouseenter', () => {
    imgTask8.setAttribute("src", "/image/1.png");
});

imgTask8.addEventListener('mouseleave', () => {
    imgTask8.setAttribute("src", "/image/2.png");
});

/* ************ задача 9  ************ */
const btnTask9 = document.querySelector('.task9 .btn-dark');
const divTask9 = document.querySelector('.task9 div');
btnTask9.addEventListener('click', () => {
    divTask9.classList.toggle('modified');
});

/* ************ задача 10  ************ */
/* ************ аналог 9  ************ */

/* ************ задача 11  ************ */
const selectTask11 = document.querySelector('.form-select');
const btnTask11 = document.querySelector('.task11 .btn-dark');
let pTask11 = document.getElementById('p-text-color');
btnTask11.addEventListener('click', () => {
    let textcolor = selectTask11.options[selectTask11.selectedIndex].text;
    color=textcolor=='Выберете цвет для абзаца ниже'? 'black': textcolor;
    pTask11.style.color = color;
});

/* ************ задача 12  ************ */
let input1Task12 = document.getElementById('input1Task12');
let input2Task12 = document.getElementById('input2Task12');
let btnTask12 = document.querySelector('.task12 button');
const errorNumber = 'Это не число';
const errorEmpty = 'Поля не должны быть пустыми';
btnTask12.addEventListener('click', () => {
    value1 = input1Task12.value;
    value2 = input2Task12.value;
    if (input1Task12.value === '' || input2Task12.value === '') alert(errorEmpty);
    else {
        if (typeof value1 === 'number') alert(`${value1} errorNumber`);
        else {
            if (typeof value2 === 'number') alert(`${value2} errorNumber`);
            else {
                let res = value1>value2 ? 1:2;
                alert(`Число больше в ${res} поле`)
                input1Task12.value = '';
                input2Task12.value = '';
            }
        }
    }
});

/* ************ задача 13  ************ */
let btnTask13 = document.querySelector('.task13 button');
let pTask13 = document.querySelector('#counting');
let count = 0;
btnTask13.addEventListener('click', () => {
    count++;
    pTask13.textContent = count;
    if (count==10) btnTask13.disabled = true;
});

/* ************ задача 14  ************ */
let btnTask14 = document.querySelector('.task14 button');
let ulTask14 = document.createElement('ul');
btnTask14.addEventListener('click', () => {
    for (let i=1; i<6; i++) {
    let liTask14 = document.createElement('li');
    liTask14.textContent=`Пункт №${i}`
    ulTask14.append(liTask14);
    }
    btnTask14.after(ulTask14);
});

//console.log(btn1Task7, btn2Task7, h6Task7);
/* ******************************************************************* */

/* function outputInputField() {
  let textInputEl = document.getElementById('input_1');
  let textInput = textInputEl.value;
  res = textInput == '' ? 'Вы ничего не ввели!' : textInput
  textInputEl.value = '';
  alert(res);
}

function replaceText(btn) {
    let textInputEl = document.getElementById('input_2');
    textInput = textInputEl.value;
    textInputEl.value = '';
    res = textInput == '' ? 'Замени на текст из поля' : textInput
    btn.textContent = res;
}
function replaceTextColorRed() {
    let elemOl = document.getElementById('ol')
    elemOl.style.color = 'red';
}
function replaceTextColorGreen() {
    let elemOl = document.getElementById('ol')
    elemOl.style.color = 'green';
}

function squareNumber() {
    let input_3 = document.getElementById('input_3');
    input_3_text = input_3.value;
    input_3.value = '';
    res = isNaN(Number(input_3_text)) || Number(input_3_text)=='' ? 'В поле не число':input_3_text**2
    alert(res);
}

function replaceInput() {
let buff;
let input_4 = document.getElementById('input_4');
let input_5 = document.getElementById('input_5');
buff = input_5.value;
input_5.value = input_4.value;
input_4.value = buff;

}
function btn_6() {
    document.getElementById('input_6').disabled = false;
    document.getElementById('input_7').disabled = true;
}

function btn_7() {
    document.getElementById('input_6').disabled = true;
    document.getElementById('input_7').disabled = false;
}

let square = document.getElementById('square');
square.addEventListener('mouseover', (event) => {
    let heading = document.getElementById('heading');
    heading.textContent = 'Наведено';
});

square.addEventListener('mouseout', (event) => {
    let heading = document.getElementById('heading');
    heading.textContent = '';
});

let btn = document.getElementById('btnTask5');
let img = document.getElementById('imgTask5');
btn.addEventListener('click', (event) => {
    attributeImg = img.getAttribute("src");
    value = attributeImg=="/image/img_1.png"? "/image/img_2.png":"/image/img_1.png";
    img.setAttribute("src", value);
});

let input = document.getElementById('inputTask6');
let btnTask6 = document.getElementById('btnTask6');
let ul = document.getElementById('ulTask6');
btnTask6.addEventListener('click', () => {
    let value = input.value.trim();
    if (value) {
    let li = document.createElement('li');
    li.textContent = value;
    ul.append(li);
    input.value = '';
    }
    else {alert('Вы не создали заметку');}
});

let inputTask7 = document.getElementById('inputTask7');
let btnTask7 = document.getElementById('btnTask7');
btnTask7.addEventListener('click', () => {
    inputTask7.after(document.createElement('input'));
    inputTask7.after(document.createElement('br'));
    inputTask7.after(document.createElement('br'));
});

let btnTask8 = document.getElementById('btnTask8');
let olTask8 = document.querySelector('#btnTask8+ol');
btnTask8.addEventListener('click', () => {
    if (olTask8.lastElementChild) {
    olTask8.lastElementChild.remove();
    }
    btnTask8.disabled = !olTask8.lastElementChild;
});

let listLi = document.querySelectorAll('#ulTask9 li');
listLi.forEach(elm => {
    elm.addEventListener('click', function() {
    this.remove();
    });
});*/