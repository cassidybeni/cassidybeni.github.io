const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const demos = new Map();

function updateDemo(demo) {
    const playing = demo.visible && !demo.failed && !reducedMotion.matches;
    if (demo.playing === playing) return;
    demo.playing = playing;
    const { media, image, poster, description } = demo;
    image.alt = playing ? `${media.dataset.title} recorded walkthrough` : description;
    image.src = playing ? media.dataset.demo : poster;
}

const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
        const demo = demos.get(target);
        demo.visible = isIntersecting;
        updateDemo(demo);
    }
});

for (const media of document.querySelectorAll('[data-demo]')) {
    const image = media.querySelector('img');
    const demo = { media, image, poster: image.getAttribute('src'), description: image.alt, visible: false, playing: false, failed: false };

    image.addEventListener('error', () => {
        if (!demo.playing) return;
        demo.failed = true;
        updateDemo(demo);
    });

    demos.set(media, demo);
    observer.observe(media);
}

reducedMotion.addEventListener('change', () => {
    for (const demo of demos.values()) updateDemo(demo);
});