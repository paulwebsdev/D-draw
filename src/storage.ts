import type { DesignDocument } from './model';
const KEY='ddraw.projects.v1';
export function loadProjects():DesignDocument[]{try{return JSON.parse(localStorage.getItem(KEY)||'[]') as DesignDocument[]}catch{return []}}
export function saveProject(doc:DesignDocument){const all=loadProjects().filter(p=>p.name!==doc.name);localStorage.setItem(KEY,JSON.stringify([doc,...all].slice(0,30)))}
