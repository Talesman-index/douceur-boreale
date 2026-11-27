/**
 * useAmbientMusic — Musique d'ambiance nuageuse, lumineuse et calme (activation / désactivation utilisateur)
 * 
 * - Lecture unique contrôlée par l'utilisateur (pas de boucle infinie automatique)
 * - Piste audio maîtresse : nappes de synthé soyeuses (Cmaj9 / Fmaj9 / Am9 / G6), piano Rhodes feutré, carillons célestes
 * - Arrêt automatique à la fin du morceau ou sur clic utilisateur
 * - Fondu d'entrée doux (fade-in 2.5s) et fondu de sortie soyeux (fade-out 1.5s)
 * - Volume calibré pour une écoute reposante (plage max 0.22)
 */

export function useAmbientMusic() {
  const isPlaying = useState<boolean>('db-ambient-music-playing', () => false)
  const isLoaded = useState<boolean>('db-ambient-music-loaded', () => false)

  let audioElement: HTMLAudioElement | null = null
  let fadeInterval: any = null

  function getAudioElement(): HTMLAudioElement | null {
    if (!import.meta.client) return null
    if (!audioElement) {
      audioElement = new Audio('/audio/douceur-boreale-sommeil.wav')
      audioElement.loop = false // Pas de boucle automatique selon le souhait de l'utilisateur
      audioElement.preload = 'auto'
      audioElement.volume = 0

      audioElement.addEventListener('canplaythrough', () => {
        isLoaded.value = true
      })

      audioElement.addEventListener('ended', () => {
        isPlaying.value = false
        if (audioElement) {
          audioElement.currentTime = 0
          audioElement.volume = 0
        }
      })
    }
    return audioElement
  }

  function clearFade() {
    if (fadeInterval) {
      clearInterval(fadeInterval)
      fadeInterval = null
    }
  }

  async function startMusic() {
    if (!import.meta.client) return
    const audio = getAudioElement()
    if (!audio) return

    clearFade()

    try {
      if (audio.paused) {
        audio.currentTime = 0
        audio.volume = 0.001
        await audio.play()
      }

      isPlaying.value = true

      // Fondu progressif soyeux vers le volume d'ambiance reposant (0.22)
      const targetVol = 0.22
      const step = 0.015
      fadeInterval = setInterval(() => {
        if (!audio || !isPlaying.value) {
          clearFade()
          return
        }
        if (audio.volume < targetVol - 0.01) {
          audio.volume = Math.min(targetVol, audio.volume + step)
        } else {
          audio.volume = targetVol
          clearFade()
        }
      }, 100)
    } catch {
      // Les navigateurs peuvent bloquer l'autoplay sans interaction utilisateur préalable
      isPlaying.value = false
    }
  }

  function stopMusic() {
    if (!import.meta.client) return
    const audio = audioElement
    if (!audio) {
      isPlaying.value = false
      return
    }

    clearFade()
    isPlaying.value = false

    // Fondu de sortie délicat vers 0
    fadeInterval = setInterval(() => {
      if (!audio) {
        clearFade()
        return
      }
      if (audio.volume > 0.02) {
        audio.volume = Math.max(0, audio.volume - 0.025)
      } else {
        audio.volume = 0
        audio.pause()
        audio.currentTime = 0
        clearFade()
      }
    }, 80)
  }

  function toggleMusic() {
    if (isPlaying.value) {
      stopMusic()
    } else {
      startMusic()
    }
  }

  return {
    isPlaying,
    isLoaded,
    toggleMusic,
    startMusic,
    stopMusic
  }
}
