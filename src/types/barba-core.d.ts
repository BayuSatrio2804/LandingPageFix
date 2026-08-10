declare module "@barba/core" {
  interface PreventData {
    el: HTMLElement;
  }

  interface Transition {
    name: string;
    leave?(): unknown;
    enter?(): unknown;
  }

  interface BarbaOptions {
    preventRunning?: boolean;
    prevent?(data: PreventData): boolean;
    transitions?: Transition[];
  }

  interface BarbaCore {
    init(options: BarbaOptions): void;
    destroy(): void;
  }

  const barba: BarbaCore;
  export default barba;
}
