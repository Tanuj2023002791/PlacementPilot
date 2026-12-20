import { useEffect, useRef, useState } from 'react';
import { X } from 'lucide-react';
import { statuses, types, today } from '../utils.js';

const empty = () => ({ company: '', role: '', type: 'Internship', status: 'Applied', dateApplied: today(), followUpDate: '', location: '', link: '', notes: '' });

export default function ApplicationForm({ application, onClose, onSave }) {
  const [form, setForm] = useState(() => ({ ...empty(), ...Object.fromEntries(Object.keys(empty()).filter(k => application?.[k] !== undefined).map(k => [k, application[k]])) }));
  const [saving, setSaving] = useState(false);
  const [errors, setErrors] = useState({});
  const [message, setMessage] = useState('');
  const dialog = useRef(null);
  useEffect(() => { dialog.current.showModal(); }, []);

  const change = event => {
    const { name, value } = event.target;
    setForm(previous => ({ ...previous, [name]: value }));
    setErrors(previous => ({ ...previous, [name]: '' }));
  };

  async function submit(event) {
    event.preventDefault();
    setSaving(true);
    setMessage('');
    try { await onSave(form); onClose(); }
    catch (error) { setMessage(error.message); setErrors(error.fields || {}); }
    finally { setSaving(false); }
  }

  function field(name, label, props = {}) {
    return <label className="field">{label}
      <input name={name} value={form[name]} onChange={change} disabled={saving} aria-invalid={Boolean(errors[name])} {...props} />
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </label>;
  }
  function select(name, label, options) {
    return <label className="field">{label}
      <select name={name} value={form[name]} onChange={change} disabled={saving}>
        {options.map(value => <option key={value}>{value}</option>)}
      </select>
      {errors[name] && <span className="field-error">{errors[name]}</span>}
    </label>;
  }

  return <dialog ref={dialog} className="modal" onCancel={e => { e.preventDefault(); if (!saving) onClose(); }}>
    <div className="modal-header"><div><h2>{application ? 'Edit application' : 'New application'}</h2><p>Keep the important details in one place.</p></div><button type="button" className="icon-button" onClick={onClose} disabled={saving} aria-label="Close"><X size={20}/></button></div>
    <form onSubmit={submit} className="application-form">
      {message && <div role="alert" className="error-banner">{message}</div>}
      <div className="form-grid">
        {field('company', 'Company *', { required: true, maxLength: 80, placeholder: 'e.g. Acme Technologies', autoFocus: true })}
        {field('role', 'Job role *', { required: true, maxLength: 120, placeholder: 'e.g. Software Developer Intern' })}
        {select('type', 'Employment type', types)}
        {select('status', 'Current stage', statuses)}
        {field('dateApplied', 'Applied on *', { required: true, type: 'date' })}
        {field('followUpDate', 'Follow-up date', { type: 'date' })}
      </div>
      {field('location', 'Location', { maxLength: 100, placeholder: 'e.g. Hyderabad / Remote' })}
      {field('link', 'Job posting URL', { type: 'url', maxLength: 500, placeholder: 'https://...' })}
      <label className="field">Notes<textarea name="notes" rows={3} value={form.notes} onChange={change} disabled={saving} maxLength={1200} placeholder="Interview details, tasks or reminders..." /></label>
      <div className="modal-footer"><button type="button" className="button secondary" onClick={onClose} disabled={saving}>Cancel</button><button className="button primary" type="submit" disabled={saving}>{saving ? 'Saving…' : application ? 'Save changes' : 'Add application'}</button></div>
    </form>
  </dialog>;
}
