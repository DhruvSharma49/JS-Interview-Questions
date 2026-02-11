// Q. Event Emitter (with on and emit) - Implement a basic publish–subscribe pattern: register handlers (on) and fire them (emit).

//Ans.

class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(event, listener) {
    if (!this.events[event]) this.events[event] = [];
    this.events[event].push(listener);
  }

  emit(event, ...args) {
    if (this.events[event]) {
      this.events[event].forEach((listener) => listener(...args));
    }
  }
}

const emitter = new EventEmitter();

emitter.on("greet", (name) => {
  console.log("Hello " + name);
});

emitter.on("greet", () => {
  console.log("Welcome!");
});

emitter.emit("greet", "Dhruv");
