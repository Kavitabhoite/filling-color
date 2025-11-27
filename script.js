let rect = document.querySelector('.rect');
rect.addEventListener('mousemove', function(details) {
    let rectLocation = rect.getBoundingClientRect();
    let mouseLocation = details.clientX - rectLocation.left;

    if (mouseLocation < rectLocation.width / 2) {
        let red = gsap.utils.mapRange(0, rectLocation.width / 2, 255, 255, mouseLocation);
        let green = gsap.utils.mapRange(0, rectLocation.width / 2, 0, 255, mouseLocation);
        let blue = gsap.utils.mapRange(0, rectLocation.width / 2, 0, 255, mouseLocation);
        gsap.to(
            rect, {
                backgroundColor: `rgb(${red}, ${green}, ${blue})`,
                ease: "power4",
            }
        )
    }
    else {
        let red = gsap.utils.mapRange(rectLocation.width / 2, rectLocation.width, 255, 0, mouseLocation);
        let green = gsap.utils.mapRange(rectLocation.width / 2, rectLocation.width, 255, 0, mouseLocation);
        let blue = gsap.utils.mapRange(rectLocation.width / 2, rectLocation.width, 255, 255, mouseLocation);
        gsap.to(
            rect, {
                backgroundColor: `rgb(${red}, ${green}, ${blue})`,
                ease: "power4",
            }
        )
    }
});