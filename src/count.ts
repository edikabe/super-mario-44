// The count commits to each attack. Neither jumping nor firing can retime it.
type Pose = 'entrance' | 'raise' | 'cast' | 'brace' | 'rush' | 'stunned' | 'hurt' | 'defeat' | 'gone'
export const courtyard = { left: 2300, right: 2610 }
const wall = 32
export class Count {
  pose: Pose = 'entrance'
  age = 0
  time = 0
  hits = 0
  x = courtyard.right - wall
  direction = -1
  waves: number[] = []
  private volley = 0
  get beaten() {
    return this.pose === 'defeat' || this.pose === 'gone'
  }
  get vulnerable() {
    return this.pose === 'stunned'
  }
  get height() {
    return this.pose === 'rush' ? 38 : this.vulnerable ? 48 : 72
  }
  get crystalX() {
    return this.x + this.direction * 199
  }
  get raising() {
    return (
      this.pose === 'raise' ||
      (this.pose === 'cast' && this.hits === 2 && this.volley === 1 && this.age > 0.52)
    )
  }
  private get chargeTime() {
    return this.hits === 2 ? 0.76 : 0.98
  }
  private change(next: Pose) {
    this.pose = next
    this.age = 0
  }
  hit() {
    if (!this.vulnerable) return false
    this.hits++
    this.change(this.hits === 3 ? 'defeat' : 'hurt')
    return true
  }
  private prepare() {
    this.volley = 0
    this.change(this.hits === 1 ? 'brace' : 'raise')
  }
  private cast() {
    this.volley++
    this.waves.push(this.x + this.direction * 32)
  }
  // Waves travel all the way off the bridge before a charge can reverse direction.
  advance(dt: number) {
    this.time += dt
    this.age += dt
    for (let i = this.waves.length - 1; i >= 0; i--) {
      const x = (this.waves[i] += this.direction * (this.hits === 2 ? 252 : 208) * dt)
      if (x < courtyard.left - 25 || x > courtyard.right + 25) this.waves.splice(i, 1)
    }
    switch (this.pose) {
      case 'entrance':
        if (this.age >= 1.55) this.prepare()
        break
      case 'hurt':
        if (this.age >= 1.05) this.prepare()
        break
      case 'raise':
        if (this.age >= 0.95) {
          this.change('cast')
          this.cast()
          return 'cast'
        }
        break
      case 'cast':
        if (this.hits === 2 && this.volley === 1 && this.age >= 1.12) {
          this.cast()
          return 'cast'
        }
        if (!this.waves.length && (this.hits !== 2 || this.volley === 2)) {
          if (this.hits === 2) this.change('brace')
          else {
            this.change('stunned')
            return 'open'
          }
        }
        break
      case 'brace':
        if (this.age >= this.chargeTime) {
          this.change('rush')
          return 'rush'
        }
        break
      case 'rush': {
        const edge = this.direction < 0 ? courtyard.left + wall : courtyard.right - wall
        this.x += this.direction * (this.hits === 2 ? 325 : 268) * dt
        if ((edge - this.x) * this.direction <= 0) {
          this.x = edge
          this.direction *= -1
          this.change('stunned')
          return 'open'
        }
        break
      }
      case 'stunned':
        if (this.age >= 2.55) this.prepare()
        break
      case 'defeat':
        if (this.age >= 1.65) this.change('gone')
        break
    }
  }
  touches(x: number, y: number) {
    if (this.waves.some((w) => Math.abs(x - w) < 18 && y >= -22)) return true
    if (this.vulnerable || this.beaten || this.pose === 'entrance' || this.pose === 'hurt') return false
    return Math.abs(x - this.x) < 33 && y >= -this.height
  }
}
