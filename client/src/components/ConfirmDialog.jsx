import { useEffect, useRef, useState } from 'react';

export default function ConfirmDialog({ application, onClose, onConfirm }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const dialog = useRef(null);
  useEffect(() => { dialog.current.showModal(); }, []);
  async function remove() {
    setBusy(true);
    try { await onConfirm(); onClose(); }
    catch (err) { setError(err.message); setBusy(false); }
  }
  return <dialog ref={dialog} className="modal confirm-modal" onCancel={e => { e.preventDefault(); if (!busy) onClose(); }}>
    <div className="modal-header"><div><h2>Delete application?</h2><p>This action cannot be undone.</p></div></div>
    <div className="confirm-body"><p>Remove your application for <strong>{application.role}</strong> at <strong>{application.company}</strong>?</p>{error && <div className="error-banner" role="alert">{error}</div>}</div>
    <div className="modal-footer"><button className="button secondary" disabled={busy} onClick={onClose}>Cancel</button><button className="button danger" disabled={busy} onClick={remove}>{busy ? 'Deleting…' : 'Delete application'}</button></div>
  </dialog>;
}
