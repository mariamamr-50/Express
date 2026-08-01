
str=["Flower","flow","Flight  "]
function longestCommonPrefix(strs) {
    strs=strs.map((word)=>word.toLowerCase());
    const firstWord=str[0];
    for(let i=0;i<firstWord.length;i++){
        for(let j=1;j<strs.length;j++){
            if(strs[j][i]!==firstWord[i]){
                return firstWord.slice(0,i);
            }
        }
    }
    return firstWord;
}

let result=longestCommonPrefix(str);    
console.log(result);