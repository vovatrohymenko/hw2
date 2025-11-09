const slider = document.querySelector(".slider__input");
const image = document.querySelector(".slider__image");

const debounce = (fn, delay = 200) => {
  let timeout;
  return (...args) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => fn(...args), delay);
  };
};
const changeImageSize = (value) => {
  const size = 100 + value * 3;
  image.style.width = `${size}px`;
  image.style.height = `${size}px`;
};

const handleSliderChange = debounce((value) => changeImageSize(value), 100);

slider.addEventListener("input", (event) => {
  handleSliderChange(event.target.value);
});
//№2
import debounce from "lodash/debounce";

const box = document.getElementById("box");
const container = document.getElementById("container");
const moveBox = (event) => {
  console.log(event.offsetX);
  console.log(event.offsetY);
  box.style.left = `${event.offsetX - 25}px`;
  box.style.top = `${event.offsetY - 25}px`;
};

const debouncedMove = debounce(moveBox, 100);

container.addEventListener("mousemove", moveBox);
