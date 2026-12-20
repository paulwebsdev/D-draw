export type Tool = 'select'|'rectangle'|'ellipse'|'line'|'text'|'pen';
export type DesignObject = { id:string; type:'rect'|'ellipse'|'line'|'text'; x:number;y:number;width:number;height:number;fill:string;stroke:string;strokeWidth:number;name:string;text?:string };
export type DesignDocument = { name:string;width:number;height:number;background:string;objects:DesignObject[] };
export const newDocument = (name='Untitled design'):DesignDocument => ({name,width:1080,height:1080,background:'#ffffff',objects:[]});
export const uid = () => globalThis.crypto?.randomUUID?.() ?? String(Date.now()+Math.random());