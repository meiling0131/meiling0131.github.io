// Words on a project card, written the way a diffusion model writes: out of noise, all at once.
// Every grain is one pixel of the finished words, moved by x_t = x_0 + sigma * noise.
// While the words are whole, the card shows its real <text> and nothing runs.
(() => {
  // Milliseconds
  const GATHER = 2600;
  const HOLD = 3600;
  const SCATTER = 1500;
  const FADE = 250;
  // Units of the picture, 1536 x 864
  const PICTURE_WIDTH = 1536;
  const TOP = 556; // the grains stay below the logo
  const BOTTOM = 864;
  const SPREAD_X = 100;
  const SPREAD_Y = 34;
  // How far apart the letters start, compared with the time one letter takes
  const STAGGER = 0.45;
  // Pixels
  const MAX_WIDTH = 1120;

  const clamp = (v) => Math.min(Math.max(v, 0), 1);
  const ease = (v) => v * v * v * (v * (v * 6 - 15) + 10);
  const normal = () => Math.sqrt(-2 * Math.log(1 - Math.random())) * Math.cos(2 * Math.PI * Math.random());
  const wait = (ms) => new Promise((done) => setTimeout(done, ms));
  const nextFrame = () => new Promise(requestAnimationFrame);

  // Draws the words once at the size of the card and keeps every pixel of them as a grain
  const readGrains = (text, font, width) => {
    const scale = width / PICTURE_WIDTH;
    const top = Math.floor(TOP * scale);
    const height = Math.ceil(BOTTOM * scale) - top;
    const c = Object.assign(document.createElement("canvas"), { width, height }).getContext("2d");
    c.setTransform(scale, 0, 0, scale, 0, -top);
    c.font = font;
    const letters = [...text.textContent].map((letter, i) => {
      const { x, y } = text.getStartPositionOfChar(i);
      c.fillText(letter, x, y);
      return { left: x * scale };
    });
    const ink = c.getImageData(0, 0, width, height).data;
    const grains = [];
    for (let y = 0; y < height; y++) {
      for (let x = 0, l = 0; x < width; x++) {
        while (l + 1 < letters.length && x >= letters[l + 1].left) l++;
        const alpha = ink[(y * width + x) * 4 + 3] / 255;
        if (alpha > 0.03) grains.push({ x, y, alpha, letter: letters[l] });
      }
    }
    return { width, height, top, scale, letters, grains, sum: new Float32Array(width * height * 4), image: new ImageData(width, height) };
  };

  // New noise, and a new order for the letters
  const shuffle = ({ letters, grains }) => {
    for (const letter of letters) letter.delay = Math.random();
    for (const grain of grains) {
      grain.noiseX = normal();
      grain.noiseY = normal();
      grain.spin = normal() * 0.35;
      grain.color = Math.random() < 0.55 ? 1 + Math.floor(Math.random() * 3) : 0;
      grain.faint = 0.5 + 0.5 * Math.random();
      grain.soft = Math.random() < 0.5;
    }
  };

  // progress 0 is all noise, 1 is the finished words
  const draw = (c, { width, height, top, scale, grains, sum, image }, colors, progress, seconds) => {
    const add = (x, y, alpha, r, g, b) => {
      if (x < 0 || y < 0 || x >= width || y >= height) return;
      const p = (y * width + x) * 4;
      sum[p] += r * alpha;
      sum[p + 1] += g * alpha;
      sum[p + 2] += b * alpha;
      sum[p + 3] += alpha;
    };
    const bell = new Float32Array(6);
    sum.fill(0);
    for (const grain of grains) {
      const sigma = 1 - ease(clamp(progress * (1 + STAGGER) - grain.letter.delay * STAGGER));
      const cos = Math.cos(grain.spin * seconds);
      const sin = Math.sin(grain.spin * seconds);
      const x = grain.x + (grain.noiseX * cos - grain.noiseY * sin) * SPREAD_X * scale * sigma;
      const y = grain.y + (grain.noiseY * cos + grain.noiseX * sin) * SPREAD_Y * scale * sigma;
      const alpha = grain.alpha * (1 - (1 - grain.faint) * clamp(sigma * 2)) * clamp(y / (24 * scale));
      const tint = clamp((sigma - 0.1) / 0.6);
      const from = colors[0];
      const to = colors[grain.color];
      const r = from[0] + (to[0] - from[0]) * tint;
      const g = from[1] + (to[1] - from[1]) * tint;
      const b = from[2] + (to[2] - from[2]) * tint;
      const column = Math.floor(x);
      const row = Math.floor(y);
      const u = x - column;
      const v = y - row;
      const blur = grain.soft ? clamp(sigma * 3) : 0;
      const sharp = alpha * (1 - blur);
      if (sharp > 0) {
        add(column, row, sharp * (1 - u) * (1 - v), r, g, b);
        add(column + 1, row, sharp * u * (1 - v), r, g, b);
        add(column, row + 1, sharp * (1 - u) * v, r, g, b);
        add(column + 1, row + 1, sharp * u * v, r, g, b);
      }
      if (blur > 0) {
        for (let i = 0; i < 6; i++) bell[i] = Math.exp(-((i - 2 - u) ** 2) / 2.9);
        for (let j = 0; j < 6; j++) {
          const share = alpha * blur * 0.24 * Math.exp(-((j - 2 - v) ** 2) / 2.9);
          for (let i = 0; i < 6; i++) add(column + i - 2, row + j - 2, share * bell[i], r, g, b);
        }
      }
    }
    const { data } = image;
    for (let p = 0; p < sum.length; p += 4) {
      const alpha = sum[p + 3];
      if (alpha > 0) {
        data[p] = sum[p] / alpha;
        data[p + 1] = sum[p + 1] / alpha;
        data[p + 2] = sum[p + 2] / alpha;
      }
      data[p + 3] = Math.min(alpha, 1) * 255;
    }
    c.putImageData(image, 0, top);
  };

  const animate = (svg) => {
    const text = svg.querySelector("text");
    const style = getComputedStyle(text);
    const font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    const canvas = document.createElement("canvas");
    canvas.setAttribute("class", "card-words");
    svg.after(canvas);
    const c = canvas.getContext("2d");
    let sheet;
    let drawnAt; // the size and font the grains were read at
    let run = 0; // goes up whenever the animation starts or stops, which ends the one before
    let running = false;

    const colors = () => [style.fill, ...style.getPropertyValue("--grains").split(",")].map((color) => color.match(/\d+/g).map(Number));

    const fit = () => {
      const box = svg.getBoundingClientRect();
      const width = Math.round(Math.min(box.width * Math.min(devicePixelRatio, 2), MAX_WIDTH));
      const now = `${width} ${document.fonts.check(font)}`;
      if (now === drawnAt) return;
      drawnAt = now;
      sheet = readGrains(text, font, width);
      canvas.width = width;
      // Fills whole CSS pixels: some browsers stretch it to that anyway, which moves the words
      canvas.height = Math.round((Math.ceil(box.height) * width) / box.width);
      shuffle(sheet);
    };

    const stop = () => {
      run++;
      running = false;
      svg.style.opacity = "";
      c.clearRect(0, 0, canvas.width, canvas.height);
    };

    const start = async () => {
      const mine = ++run;
      running = true;
      svg.style.opacity = 0;
      const sweep = async (from, to, ms) => {
        const begun = performance.now();
        for (let now = begun; mine === run; now = await nextFrame()) {
          const done = clamp((now - begun) / ms);
          draw(c, sheet, colors(), from + (to - from) * done, now / 1000);
          if (done === 1) return;
        }
      };
      await Promise.race([document.fonts.load(font, text.textContent), wait(2000)]);
      canvas.animate({ opacity: [0, 1] }, 2 * FADE);
      while (mine === run) {
        fit();
        await sweep(0, 1, GATHER);
        if (mine !== run) return;
        svg.style.opacity = 1;
        await svg.animate({ opacity: [0, 1] }, FADE).finished;
        if (mine !== run) return;
        c.clearRect(0, 0, canvas.width, canvas.height);
        await wait(HOLD);
        if (mine !== run) return;
        shuffle(sheet);
        draw(c, sheet, colors(), 1, 0);
        svg.style.opacity = 0;
        await sweep(1, 0, SCATTER);
      }
    };

    const watch = new IntersectionObserver(
      (entries) => {
        const { isIntersecting, intersectionRatio } = entries.at(-1);
        if (!isIntersecting) stop();
        else if (!running && intersectionRatio >= 0.5 && !calm.matches) start();
      },
      { threshold: [0, 0.5] },
    );
    watch.observe(svg);
    calm.addEventListener("change", () => {
      stop();
      watch.unobserve(svg);
      watch.observe(svg);
    });
  };

  document.querySelectorAll("svg.card-words").forEach(animate);
})();
