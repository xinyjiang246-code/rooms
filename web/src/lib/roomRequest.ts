type RoomKey = { place: string; sid: string };

export function roomRequestGate<M>(initialPlace: string) {
  let place = initialPlace;
  let current: {controller: AbortController; mode: M; place: string} | null = null;
  function cancel() {
    const previous = current;
    current = null;
    previous?.controller.abort();
  }
  return {
    get current() { return current; },
    changeRoom(next: string) {
      if (place === next) return false;
      place = next;
      cancel();
      return true;
    },
    start(mode: M) {
      cancel();
      const controller = new AbortController();
      current = {controller, mode, place};
      return controller;
    },
    owns(controller: AbortController) {
      return current?.controller === controller && current.place === place && !controller.signal.aborted;
    },
    finish(controller: AbortController) {
      if (current?.controller !== controller) return false;
      current = null;
      return true;
    },
    cancel,
  };
}

export function applyToOriginRoom<T extends RoomKey>(current: T, origin: RoomKey, update: (s: T) => T): T {
  return current.place === origin.place && current.sid === origin.sid ? update(current) : current;
}
