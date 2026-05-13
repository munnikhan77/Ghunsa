export function useColors() {
  const stringToColour = (str) => {
    let hash = 0
    str?.split('').forEach((char) => {
      hash = char.charCodeAt(0) + ((hash << 5) - hash)
    })
    let colour = '#'
    for (let i = 0; i < 3; i++) {
      const value = (hash >> (i * 8)) & 0xff
      colour += value.toString(16).padStart(2, '0')
    }
    return colour
  }
  const idealTextColor = (bgColor) => {
    if (bgColor) {
      var nThreshold = 105
      var components = getRGBComponents(bgColor)
      var bgDelta = components.R * 0.299 + components.G * 0.587 + components.B * 0.114

      return 255 - bgDelta < nThreshold ? '#444' : '#ffffff'
    } else {
      return '#444'
    }
  }

  const getRGBComponents = (color) => {
    var r = color.substring(1, 3)
    var g = color.substring(3, 5)
    var b = color.substring(5, 7)

    return {
      R: parseInt(r, 16),
      G: parseInt(g, 16),
      B: parseInt(b, 16),
    }
  }

  return {
    stringToColour,
    getRGBComponents,
    idealTextColor,
  }
}
