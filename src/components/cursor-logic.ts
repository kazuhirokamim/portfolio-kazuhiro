export type CursorMode = "hidden" | "idle" | "hover";

/** O mínimo que a lógica precisa de um Element (permite testar sem DOM). */
export interface ClosestCapable {
  closest(selector: string): unknown;
}

export const CONTACT_SELECTOR = "#contact";
export const INTERACTIVE_SELECTOR =
  "a, button, [role=switch], [data-cursor=hover], input, textarea";

/** O cursor personalizado só roda com ponteiro fino (mouse) e sem prefers-reduced-motion. */
export function isCursorEnabled(opts: {
  reducedMotion: boolean;
  finePointer: boolean;
}): boolean {
  return opts.finePointer && !opts.reducedMotion;
}

/**
 * Estado do cursor para o elemento sob o ponteiro:
 * contato => hidden (aparece o cursor do sistema), interativo => hover, resto => idle.
 * Alvo que não é Element (documento, janela, null) conta como área comum.
 */
export function cursorModeForTarget(target: ClosestCapable | null): CursorMode {
  if (!target) return "idle";
  if (target.closest(CONTACT_SELECTOR)) return "hidden";
  return target.closest(INTERACTIVE_SELECTOR) ? "hover" : "idle";
}

/** Memoriza o último alvo: closest() só roda quando o elemento sob o ponteiro muda. */
export function createCursorTracker() {
  let lastTarget: ClosestCapable | null | undefined;
  let lastMode: CursorMode = "hidden";

  return {
    resolve(target: ClosestCapable | null): CursorMode {
      if (target === lastTarget) return lastMode;
      lastTarget = target;
      lastMode = cursorModeForTarget(target);
      return lastMode;
    },
    reset() {
      lastTarget = undefined;
      lastMode = "hidden";
    },
  };
}
