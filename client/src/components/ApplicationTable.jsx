import { ExternalLink, Pencil, Trash2, BriefcaseBusiness } from 'lucide-react';
import { formatDate, initials, stageClass } from '../utils.js';

export default function ApplicationTable({ rows, onEdit, onDelete, filtered, onAdd }) {
  if (!rows.length) return <div className="empty"><div className="empty-icon"><BriefcaseBusiness size={28}/></div><h3>{filtered ? 'No matching applications' : 'Your next opportunity starts here'}</h3><p>{filtered ? 'Try another search or clear your filters.' : 'Add an application to track its progress.'}</p>{!filtered && <button className="button primary" onClick={onAdd}>Add application</button>}</div>;
  return <div className="table-scroll"><table>
    <thead><tr><th>Company / role</th><th>Stage</th><th>Applied on</th><th>Follow-up</th><th className="actions">Actions</th></tr></thead>
    <tbody>{rows.map(app => <tr key={app._id}>
      <td><div className="company-cell"><div className={'company-icon tint-' + (app.company.charCodeAt(0) % 5)}>{initials(app.company)}</div><div><strong>{app.company}</strong><span>{app.role}</span><small>{app.type}{app.location ? ' · ' + app.location : ''}</small></div></div></td>
      <td><span className={'status ' + stageClass(app.status)}><i/>{app.status}</span></td>
      <td className="date" data-label="Applied">{formatDate(app.dateApplied)}</td><td className="date" data-label="Follow-up">{formatDate(app.followUpDate)}</td>
      <td><div className="row-actions">{app.link && <a className="icon-button" href={app.link} target="_blank" rel="noreferrer" aria-label={'Open job posting for ' + app.company}><ExternalLink size={16}/></a>}<button className="icon-button" aria-label={'Edit ' + app.company} onClick={() => onEdit(app)}><Pencil size={16}/></button><button className="icon-button delete" aria-label={'Delete ' + app.company} onClick={() => onDelete(app)}><Trash2 size={16}/></button></div></td>
    </tr>)}</tbody>
  </table></div>;
}
