const normalSentence = document.querySelector('#normal_sentence');
console.log(normalSentence.value);

const upperCasespan=document.querySelector('#uppercase');
const lowerCasespan=document.querySelector('#lowercase');
const camelCasespan=document.querySelector('#camelcase');
const pascalCasespan=document.querySelector('#pascal');
const snakeCasespan=document.querySelector('#snake');
const trimCasespan=document.querySelector('#trim');
const kebabCasespan=document.querySelector('#kebab');

// Function to convert to camelCase
  function toCamelCase(str) {
    return str
      .toLowerCase()
      .replace(/[^a-zA-Z0-9]+(.)/g, (_, chr) => chr.toUpperCase());
  }
function toPascalCase(str) {
  const camel = toCamelCase(str); 
  return camel.charAt(0).toUpperCase() + camel.slice(1);
} 
function toSnakeCase(str){
    return str
    .trim()
    .toLowerCase()
    .replace(/[^a-zA-Z0-9]+/g, "_") 
    .replace(/^_+|_+$/g, ""); 

}
function toKebabCase(str) {
  return str
    .trim()                      
    .toLowerCase()                
    .replace(/[^a-zA-Z0-9]+/g, "-") 
    .replace(/^-+|-+$/g, "");     
}

normalSentence.addEventListener("input",()=>{
  upperCasespan.textContent=normalSentence.value.toUpperCase();
})
normalSentence.addEventListener("input",()=>{
  lowerCasespan.textContent=normalSentence.value.toLowerCase();
})
normalSentence.addEventListener("input",()=>{
  camelCasespan.textContent=toCamelCase(normalSentence.value);
})
normalSentence.addEventListener("input",()=>{
  pascalCasespan.textContent=toPascalCase(normalSentence.value);
})
normalSentence.addEventListener("input",()=>{
  snakeCasespan.textContent=toSnakeCase(normalSentence.value);
})
normalSentence.addEventListener("input",()=>{
  kebabCasespan.textContent=toKebabCase(normalSentence.value);
})
normalSentence.addEventListener("input",()=>{
  trimCasespan.textContent=normalSentence.value.trim();
})