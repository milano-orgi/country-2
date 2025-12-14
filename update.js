import countries from "./data.js";

let darkMode = document.querySelector(`.dark_mode`);
let lightMode = document.querySelector(`.light_mode`);
let body = document.body;
let ul = document.querySelector(`ul`);
let input = document.querySelector(`.input`);
let selectEL = document.querySelector(`select`);

let mode = localStorage.getItem(`mode`);

if (localStorage.getItem(`mode`) == `dark`) {
  body.classList.add(`dark-mode`);
}
darkMode.addEventListener(`click`, () => {
  body.classList.toggle(`dark-mode`);
  darkMode.classList.toggle(`hidden`);
  lightMode.classList.toggle(`hidden`);
  if (body.classList.contains(`dark-mode`)) {
    localStorage.setItem(`mode`, `dark`);
  } else {
    localStorage.setItem(`mode`, `light`);
  }
});

lightMode.addEventListener(`click`, () => {
  body.classList.toggle(`dark-mode`);
  darkMode.classList.toggle(`hidden`);
  lightMode.classList.toggle(`hidden`);
  if (body.classList.contains(`dark-mode`)) {
    localStorage.setItem(`mode`, `dark`);
  } else {
    localStorage.setItem(`mode`, `light`);
  }
});

function davaltlar(list) {
  ul.innerHTML = "";
  list.forEach((item) => {
    ul.innerHTML += `  <li class="country" data-id="${item.id}">
            <img src=${item.flag} alt="">
            <div class="country__intro">
                <h4 class="name">${item.name}</h4>
                <p>Population: <span>${item.population} </span></p>
                <p >Region: <span class='region'>${item.region} </span></p>
                <p>Capital: <span>${item.capital}</span></p>
            </div>
        </li>
`;
  });
}
davaltlar(countries);

function search() {
  input.addEventListener(`input`, (e) => {
    let target = e.target.value.toLowerCase();

    let rezult = countries.filter((item) => {
      return item.name.toLocaleLowerCase().includes(target);
    });
    davaltlar(rezult);
    console.log(rezult);
  });
}
search();

function select() {
  selectEL.addEventListener(`change`, (e) => {
    let res = e.target.value.toLocaleLowerCase();
    let flt = countries.filter((item) => {
      return item.region.toLocaleLowerCase().includes(res);
    });
    davaltlar(flt);
    console.log(flt);
  });
}
select();

ul.addEventListener(`click`, (e) => {
  let li = e.target.closest(`.country`);
  console.log(li);
});

ul.addEventListener("click", (e) => {
  let li = e.target.closest(".country");
  if (!li) return;

  let id = li.dataset.id;
  window.location.href = `detailst.html?id=${id}`;
});
