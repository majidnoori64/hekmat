import { ref, computed, onUnmounted } from 'vue'

export function useTimer(initialSeconds = 60, redirectUrl = null, onFinish = null) {
    const timeLeft = ref(initialSeconds)
    let timer = null
    const formattedTime = computed(() => {
        const minutes = Math.floor(timeLeft.value / 60)
        const seconds = timeLeft.value % 60
        return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
    })
    const startTimer = () => {
        clearInterval(timer)
        timeLeft.value = initialSeconds

        timer = setInterval(() => {
            if (timeLeft.value > 0) {
                timeLeft.value--
            } else {
                clearInterval(timer)
                if (onFinish) onFinish()
            }
        }, 1000)
    }

    const stopTimer = () => clearInterval(timer)

    onUnmounted(() => clearInterval(timer))

    return {
        timeLeft,
        formattedTime,
        startTimer,
        stopTimer,
    }
}