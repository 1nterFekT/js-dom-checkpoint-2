import cats from "./cats.js";

// комменты создал для понимания, че вообще в этом хаосе творится
// стили для всей страницы
document.body.style.display = "flex";
document.body.style.flexWrap = "wrap";
document.body.style.gap = "15px";
document.body.style.backgroundColor = "#F0F8FF";
document.body.style.justifyContent = "center";
document.body.style.fontFamily = '"Courier New", Courier, monospace';

for (const cat of cats) {
    // див основной карточки
    const card = document.createElement("div");
    card.style.width = "300px";
    card.style.height = "500px";
    card.style.backgroundColor = "#fff";
    card.style.boxShadow = "2px 6px 15px 0px rgba(6, 7, 7, 0.3)";
    card.style.borderRadius = "20px";
    card.style.display = "flex";
    card.style.flexDirection = "column";
    card.style.justifyContent = "start";
    card.style.overflow = "hidden";

    // картинка
    const cardImgWrapper = document.createElement("div");
    cardImgWrapper.style.width = "100%";
    cardImgWrapper.style.height = "40%";
    cardImgWrapper.style.backgroundImage = `url("${cat.img_link}")`;
    cardImgWrapper.style.backgroundSize = "100%";
    cardImgWrapper.style.backgroundPosition = "center";
    card.append(cardImgWrapper);

    // враппер для имени и кнопки избранное
    // на моменте написания комментов задумался, что стоило весь текст в карточке заврапить, но мне стало лень :)
    const nameWrapper = document.createElement("div");
    nameWrapper.style.margin = "10px 0 0 15px";
    nameWrapper.style.display = "flex";
    nameWrapper.style.gap = "5px";
    nameWrapper.style.alignItems = "center";

    // имя кошечки или кота
    const name = document.createElement("h2");
    name.style.margin = "0";
    name.textContent = cat.name;
    nameWrapper.append(name);

    // кнопка избранное (по заданию не нужно ей делать реализацию, но я хочу)
    // изначально из файла подгружается favourite, но на сайте можно динамически это менять
    const favouriteButton = document.createElement("a");
    favouriteButton.href = "#";
    favouriteButton.style.textDecoration = "none";
    favouriteButton.textContent = cat.favourite ? "❤️" : "🤍";
    favouriteButton.style.fontSize = "24px";
    nameWrapper.append(favouriteButton);
    card.append(nameWrapper);

    favouriteButton.addEventListener("click", (e) => {
        if (e.target.textContent === "❤️") {
            favouriteButton.textContent = "🤍";
        } else {
            favouriteButton.textContent = "❤️";
        }
    });

    // возраст
    const age = document.createElement("p");
    age.style.margin = "5px 0 0 15px";
    age.textContent = `Возраст: ${cat.age}`;
    card.append(age);

    // рейтинг (что бы то ни было)
    const rating = document.createElement("p");
    rating.style.margin = "0 0 0 15px";
    rating.textContent = `Рейтинг?: ${cat.rate}`;
    card.append(rating);

    // описание
    const desc = document.createElement("p");
    desc.style.margin = "15px 15px 0";
    desc.textContent = `Описание: ${cat.description}`;
    card.append(desc);

    document.body.append(card);
}
