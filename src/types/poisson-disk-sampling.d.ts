declare module 'poisson-disk-sampling' {
  type Options = {
    shape: number[]
    minDistance: number
    maxDistance?: number
    tries?: number
  }

  export default class PoissonDiskSampling {
    constructor(options: Options)
    fill(): number[][]
  }
}
