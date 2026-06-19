/**
 * Alert Component - Reusable message box
 *
 * Props:
 * - type: 'success' | 'error' | 'warning' | 'info'
 * - children: message text or nodes
 *
 * Interview Point: Reusable UI component with semantic styling.
 */

export default function Alert({ type = 'info', children }) {
  return <div className={`alert alert-${type}`}>{children}</div>
}
