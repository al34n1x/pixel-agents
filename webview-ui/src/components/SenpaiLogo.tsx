import logoUrl from '../../public/brand/senpai-logo-white.png?inline';
import { SENPAI_LOGO_INSET_PX, SENPAI_LOGO_WIDTH_PX } from '../constants.js';

/**
 * The Senpai Academy logo, white on the office's azul noche (Manual de marca: the white
 * version on dark backgrounds, never under its 180 px screen minimum). Inlined so it draws
 * in the VS Code webview too, where resources are served cross-origin.
 */
export function SenpaiLogo({ className = '' }: { className?: string }) {
  return (
    <img
      src={logoUrl}
      alt="Senpai Academy"
      draggable={false}
      className={`pointer-events-none select-none ${className}`}
      style={{ width: SENPAI_LOGO_WIDTH_PX, height: 'auto' }}
    />
  );
}

/** The logo in the office's top-right corner, clear of the edges by its safe area. */
export function OfficeSenpaiLogo() {
  return (
    <div
      className="absolute z-10 pointer-events-none"
      style={{ top: SENPAI_LOGO_INSET_PX, right: SENPAI_LOGO_INSET_PX }}
    >
      <SenpaiLogo />
    </div>
  );
}
