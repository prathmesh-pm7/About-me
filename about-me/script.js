// Print the portfolio in its compact résumé format.
document.querySelector('#print-resume')?.addEventListener('click', () => window.print());

// Filter the existing published cards locally; no requests or stored queries.
const search = document.querySelector('#project-search');
const query = document.querySelector('#project-query');
const cards = [...document.querySelectorAll('.projects-grid .project')];
const searchable = new Map(cards.map(card=>[card,card.innerText.toLowerCase()]));
function applyFilter(){
  const words=query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
  let count=0;
  cards.forEach(card=>{card.hidden=!words.every(word=>searchable.get(card).includes(word));if(!card.hidden)count++;});
  document.querySelector('#search-status').textContent=words.length?count+' matching '+(count===1?'project':'projects'):'';
  document.querySelector('#no-projects').hidden=count!==0;
}
if(search&&query){
  search.hidden=false;
  query.addEventListener('input',applyFilter);
  document.querySelector('#clear-query').addEventListener('click',()=>{query.value='';applyFilter();query.focus();});
  // Keep every stable project URL usable, even if a search hid it.
  document.querySelectorAll('.project-index a').forEach(a=>a.addEventListener('click',()=>{query.value='';applyFilter();}));
  window.addEventListener('hashchange',()=>{if(location.hash.startsWith('#project-')){query.value='';applyFilter();}});
}
