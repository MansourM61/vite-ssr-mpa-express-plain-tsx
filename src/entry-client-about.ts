document.addEventListener('DOMContentLoaded', () => {
    let i = 0
    const step = 180.0 / 36.0
    const period = 100
    let rotate = true

    const starIcon = document.getElementById('star')
    const interval = setInterval(() => {
        if (rotate) {
            starIcon!.style.transform = `rotate(${step * i++}deg)`
        }
    }, period)

    const toggleButton = document.getElementById('toggle-rotation')
    toggleButton?.addEventListener('click', () => {
        rotate = !rotate
    })
})
