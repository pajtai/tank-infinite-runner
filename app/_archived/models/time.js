class Time {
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

const time = new Time();

export { time, Time };
