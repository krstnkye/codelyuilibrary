/* Codely chunked component source loader */
(function(){
"use strict";

var recipes=window.CL_R||[];
var byId={};
var loadedCategories={};
var inflight={};

recipes.forEach(function(recipe){
  var id=recipe._id||String(recipe.n||'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  recipe._id=id;
  byId[id]=recipe;
});

function mergeSource(source){
  var recipe=byId[source.id];
  if(!recipe)return;
  recipe.h=source.h||'';
  recipe.css=source.css||'';
  recipe.js=source.js||'';
  if(source.s)recipe.s=source.s;
  recipe.p=source.p||recipe.p||'center';
  recipe.html=recipe.h;
  recipe._loaded=true;
}

function loadCategory(category){
  if(loadedCategories[category])return Promise.resolve();
  if(inflight[category])return inflight[category];
  inflight[category]=fetch('data/chunks/'+encodeURIComponent(category)+'.json',{cache:'force-cache'})
    .then(function(response){
      if(!response.ok)throw new Error('Could not load component source ('+response.status+')');
      return response.json();
    })
    .then(function(chunk){
      chunk.forEach(mergeSource);
      loadedCategories[category]=true;
      delete inflight[category];
    })
    .catch(function(error){
      delete inflight[category];
      throw error;
    });
  return inflight[category];
}

function loadRecipe(id){
  var recipe=byId[id];
  if(!recipe)return Promise.reject(new Error('Unknown component: '+id));
  if(recipe._loaded)return Promise.resolve(recipe);
  return loadCategory(recipe._chunk||recipe.c).then(function(){return recipe});
}

window.CL_STORE={
  byId:byId,
  loadRecipe:loadRecipe,
  loadCategory:loadCategory,
  isLoaded:function(id){return Boolean(byId[id]&&byId[id]._loaded)},
  loadedCategories:loadedCategories
};
})();
