let activeDemo;

function setDemoPlaying(demo, playing) {
    const { button, image, poster, description } = demo;
    const action = playing ? 'Stop' : 'Play';
    image.alt = playing ? `${button.dataset.title} recorded walkthrough` : description;
    image.src = playing ? button.dataset.demo : poster;
    button.classList.toggle('is-playing', playing);
    button.setAttribute('aria-label', `${action} ${button.dataset.title} demo`);
    button.title = `${action} demo`;
    activeDemo = playing ? demo : undefined;
}

for (const button of document.querySelectorAll('.demo-control')) {
    const image = button.parentElement.querySelector('img');
    const demo = { button, image, poster: image.getAttribute('src'), description: image.alt };

    button.addEventListener('click', () => {
        const shouldPlay = activeDemo !== demo;
        if (activeDemo) setDemoPlaying(activeDemo, false);
        if (shouldPlay) setDemoPlaying(demo, true);
    });

    image.addEventListener('error', () => {
        if (activeDemo !== demo) return;
        setDemoPlaying(demo, false);
        button.title = 'Demo unavailable. Try again.';
        button.setAttribute('aria-label', `Retry ${button.dataset.title} demo`);
    });

    button.hidden = false;
}