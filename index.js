// 简化选择器函数
function $$(element) {
  return document.querySelectorAll(element);
}
function $(element) {
  return document.querySelector(element);
}

// 获取元素
let items   = $$('.carousel .images > li');
let prevBtn = $('.carousel .prev');
let nextBtn = $('.carousel .next');
let bullet  = $$('.carousel .bullet > li');

let index = 0;
let timer = null;

// 清除当前激活状态
let clearActive = () => {
  items.forEach(item => {
    item.classList.remove('active');
  });
  bullet.forEach(e => {
    e.classList.remove('active');
  });
};

// 添加激活状态
let addActive = j => {
  items[j].classList.add('active');
  bullet[j].classList.add('active');
};

// 自动播放逻辑
let goPlay = () => {
  clearActive();
  index = ++index % items.length;
  addActive(index);
};

// 右按钮事件
nextBtn.addEventListener('click', () => {
  clearInterval(timer);
  clearActive();
  index = ++index % items.length;
  addActive(index);
  autoPlay();
});

// 左按钮事件
prevBtn.addEventListener('click', () => {
  clearInterval(timer);
  clearActive();
  index = (--index + items.length) % items.length;
  addActive(index);
  autoPlay();
});

// 鼠标移入小圆点事件
bullet.forEach((e, i) => {
  e.addEventListener('mouseover', () => {
    clearInterval(timer);
    clearActive();
    index = i;
    addActive(i);
    autoPlay();
  });
});

// 自动播放函数
let autoPlay = () => {
  timer = setInterval(goPlay, 3000);
};
autoPlay();
