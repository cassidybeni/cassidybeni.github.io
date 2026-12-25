const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

function setDemoPlaying(demo, playing) {
    if (demo.playing === playing) return;
    demo.playing = playing;
    const { button, image, poster, description } = demo;
    const action = playing ? 'Stop' : 'Play';
    image.alt = playing ? `${button.dataset.title} recorded walkthrough` : description;
    image.src = playing ? button.dataset.demo : poster;
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-label', `${action} ${button.dataset.title} demo`);
    button.title = `${action} demo`;
}

const demos = new Map();
const observer = new IntersectionObserver(entries => {
    for (const { target, isIntersecting } of entries) {
        const demo = demos.get(target);
        if (!isIntersecting) {
            setDemoPlaying(demo, false);
        } else if (!reducedMotion.matches && !demo.autoplayDisabled) {
            setDemoPlaying(demo, true);
        }
    }
});

reducedMotion.addEventListener('change', () => {
    if (reducedMotion.matches) {
        for (const demo of demos.values()) setDemoPlaying(demo, false);
    }
});

for (const button of document.querySelectorAll('.demo-control')) {
    const media = button.parentElement;
    const image = media.querySelector('img');
    const demo = { button, image, poster: image.getAttribute('src'), description: image.alt, playing: false, autoplayDisabled: false };

    button.addEventListener('click', () => {
        demo.autoplayDisabled = demo.playing;
        setDemoPlaying(demo, !demo.playing);
    });

    image.addEventListener('error', () => {
        if (!demo.playing) return;
        demo.autoplayDisabled = true;
        setDemoPlaying(demo, false);
        button.title = 'Demo unavailable. Try again.';
        button.setAttribute('aria-label', `Retry ${button.dataset.title} demo`);
    });

    demos.set(media, demo);
    observer.observe(media);
    button.hidden = false;
}