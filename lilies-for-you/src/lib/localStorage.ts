export function saveBouquet(data:{flowers:string[],message:string}){
  try{ localStorage.setItem('lilies:bouquet', JSON.stringify(data)) }catch(e){}
}
export function loadBouquet():{flowers:string[],message:string}|null{
  try{ const t=localStorage.getItem('lilies:bouquet'); return t?JSON.parse(t):null }catch(e){return null}
}
