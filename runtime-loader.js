/* Codely chunked component source loader */
(function(root,factory){
"use strict";
var api=factory();
if(typeof module==='object'&&module.exports)module.exports=api;
if(root){
  root.CL_STORE=api.createStore(root.CL_R||[],{
    fetch:root.fetch?root.fetch.bind(root):(typeof fetch==='function'?fetch:null)
  });
}
})(typeof window!=='undefined'?window:null,function(){
"use strict";
function own(value,key){return Object.prototype.hasOwnProperty.call(value,key)}
function createStore(recipes,options){
  recipes=Array.isArray(recipes)?recipes:[];
  options=options||{};
  var request=options.fetch;
  var base=options.base||'data/chunks/';
  var byId=Object.create(null);
  var loadedCategories=Object.create(null);
  var inflight=Object.create(null);
  recipes.forEach(function(recipe){
    var id=recipe._id||String(recipe.n||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
    recipe._id=id;
    byId[id]=recipe;
  });
  function categoryFor(recipe){return recipe&&(recipe._chunk||recipe.c)}
  function expectedIds(category){return Object.keys(byId).filter(function(id){return categoryFor(byId[id])===category})}
  function validateChunk(category,chunk){
    if(!Array.isArray(chunk))throw new Error('Component source chunk '+category+' must be an array');
    var seen=Object.create(null);
    chunk.forEach(function(source){
      var recipe=source&&typeof source==='object'&&byId[source.id];
      if(!recipe||categoryFor(recipe)!==category)throw new Error('Component '+String(source&&source.id||'without an id')+' does not belong to chunk '+category);
      if(seen[source.id])throw new Error('Component source chunk '+category+' contains duplicate '+source.id);
      if(typeof source.h!=='string'||!source.h.trim()||typeof source.css!=='string'||typeof source.js!=='string'||
          (source.s!=null&&typeof source.s!=='string')||(source.p!=null&&typeof source.p!=='string')){
        throw new Error('Invalid source for component '+source.id);
      }
      seen[source.id]=true;
    });
    expectedIds(category).forEach(function(id){if(!seen[id])throw new Error('Component source chunk '+category+' did not contain component '+id)});
  }
  function mergeSource(source){
    var recipe=byId[source.id];
    recipe.h=source.h||'';
    recipe.css=source.css||'';
    recipe.js=source.js||'';
    if(own(source,'s'))recipe.s=source.s;
    recipe.p=source.p||recipe.p||'center';
    recipe.html=recipe.h;
    recipe._loaded=true;
  }
  function loadCategory(category){
    if(loadedCategories[category])return Promise.resolve();
    if(inflight[category])return inflight[category];
    if(!expectedIds(category).length)return Promise.reject(new Error('Unknown component category: '+category));
    if(typeof request!=='function')return Promise.reject(new Error('Component source loader requires fetch'));
    inflight[category]=request(base+encodeURIComponent(category)+'.json',{cache:'force-cache'})
      .then(function(response){
        if(!response||!response.ok)throw new Error('Could not load component source ('+(response&&response.status||'network')+')');
        return response.json();
      })
      .then(function(chunk){
        validateChunk(category,chunk);
        chunk.forEach(mergeSource);
        loadedCategories[category]=true;
        delete inflight[category];
      })
      .catch(function(error){delete inflight[category];throw error});
    return inflight[category];
  }
  function loadRecipe(id){
    var recipe=byId[id];
    if(!recipe)return Promise.reject(new Error('Unknown component: '+id));
    if(recipe._loaded)return Promise.resolve(recipe);
    return loadCategory(categoryFor(recipe)).then(function(){
      if(!recipe._loaded)throw new Error('Component source chunk '+categoryFor(recipe)+' did not contain component '+id);
      return recipe;
    });
  }
  return {
    byId:byId,
    loadRecipe:loadRecipe,
    loadCategory:loadCategory,
    isLoaded:function(id){return Boolean(byId[id]&&byId[id]._loaded)},
    loadedCategories:loadedCategories
  };
}
return {createStore:createStore};
});
