class Time {

  private current: number;
  private delta: number;
  private last: number;
  private total: number;

  constructor() {
    this.last = this.current = new Date().getTime();
    this.total = 0;
  }

  markTime() {
    this.current = new Date().getTime();
    this.delta = this.current - this.last;
    this.last = this.current;
    this.total += this.delta;
  }

  clear() {
    this.total = 0;
  }

  deltaSinceLastMark() {
    return this.delta;
  }

  timeSinceLastClear() {
    return this.total;
  }
}

export { Time };
